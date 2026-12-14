import * as fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir, tmpdir } from 'node:os'
import { createHash, randomUUID } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { parseArgs } from 'node:util'

const repo = fs.realpathSync(path.dirname(fileURLToPath(import.meta.url)))
const meta = '.orca-bots'
const record = meta + '/state.json'
const workers = ['coder', 'investigator', 'reviewer', 'runner', 'scout', 'ui']
const refs = ['worker-settings', 'project-profile', 'role-skills', 'skill-sources']
const mirrors = ['.agents', '.claude']
const json = data => JSON.stringify(data, null, 2) + '\n'
const lf = text => text?.replaceAll('\r\n', '\n')
const hash = text => text === null ? null : createHash('sha256').update(text).digest('hex')
const usage = `node bot.mjs install HOME ROLE [--from SHA | --init-soul]
node bot.mjs update HOME
node bot.mjs restore HOME BACKUP_ID
默认仅预览。--apply 执行，--diff 显示正文差异。
安装或更新可重复传 --resolved 已手动合并的源路径 或 --sync 已核对的副本路径。`

function check(ok, message) {
  if (!ok) throw new Error(message)
}

// Only repository-defined paths can be written, including during restore.
function layout(role) {
  check(typeof role === 'string' && /^[a-z][a-z0-9-]*$/.test(role) &&
    fs.readdirSync(path.join(repo, 'roles')).includes(role), '岗位无效，请查看 roles/')
  const common = 'skills/orca-team-workflow/'
  const files = new Map()
  for (const file of ['SOUL.md', 'skills/' + role + '/SKILL.md'])
    files.set(file, 'roles/' + role + '/' + file)
  for (const file of ['SKILL.md', ...refs.map(name => 'references/' + name + '.md')])
    files.set(common + file, 'common/' + common + file)
  for (const name of workers) files.set('workers/' + name + '.md', 'workers/' + name + '.md')
  return files
}

// Reject links in every component, even when the leaf does not exist yet.
function inspect(root, file, directory = false) {
  let current = root
  const parts = file.split('/')
  for (const [i, part] of parts.entries()) {
    current = path.join(current, part)
    const stat = fs.lstatSync(current, { throwIfNoEntry: false })
    if (!stat) return false
    const dir = directory || i < parts.length - 1
    check(dir ? stat.isDirectory() : stat.isFile() && stat.nlink === 1,
      '拒绝链接、硬链接或类型不符的路径 ' + current)
  }
  return true
}

function read(root, file) {
  if (!inspect(root, file)) return null
  const bytes = fs.readFileSync(path.join(root, file))
  const text = bytes.toString('utf8')
  check(!text.includes('\0') && bytes.equals(Buffer.from(text)), '需要 UTF-8 文本 ' + file)
  return text
}

// A known alias is read-only for this tool. Never write through it.
function linked(home, mirror, skill) {
  inspect(home, mirror, true)
  for (const source of ['skills', 'skills/' + skill]) {
    const entry = path.join(home, mirror, source)
    const stat = fs.lstatSync(entry, { throwIfNoEntry: false })
    if (!stat) return false
    if (stat.isSymbolicLink()) {
      const target = path.resolve(path.dirname(entry), fs.readlinkSync(entry))
      const expected = path.join(home, source)
      check(path.relative(expected, target) === '' &&
        (!fs.existsSync(expected) || path.relative(expected, fs.realpathSync(entry)) === ''),
        '链接目标不符 ' + entry)
      return true
    }
    check(stat.isDirectory(), '需要目录 ' + entry)
  }
  return false
}

function git(args, allowDifference = false) {
  const result = spawnSync('git', args, { cwd: repo, encoding: 'utf8', windowsHide: true })
  if (result.error) throw result.error
  check(result.status === 0 || (allowDifference && result.status === 1),
    result.stderr || 'Git 合并冲突，请手动合并')
  return result.stdout
}

function legacy(sha, paths) {
  check(/^[a-f0-9]{7,40}$/i.test(sha), '--from 需要原模板的提交 SHA')
  const tree = git(['ls-tree', '-r', '--name-only', sha, '--', ...paths]).trim().split('\n')
  check(tree.includes(paths[0]), '旧版本中没有此岗位')
  return new Map(tree.map(file => [file, git(['cat-file', 'blob', sha + ':' + file])]))
}

function render(file, text) {
  return file.startsWith('workers/') ? text?.replaceAll('../common/skills/', '../skills/') : text
}

function compare(local, upstream, base) {
  const dir = fs.mkdtempSync(path.join(tmpdir(), 'orca-bots-'))
  try {
    const paths = [local, upstream, base].map((text, index) => {
      const file = path.join(dir, String(index))
      fs.writeFileSync(file, text ?? '', { flag: 'wx', mode: 0o600 })
      return file
    })
    if (base === undefined)
      return git(['diff', '--no-index', '--no-ext-diff', '--no-textconv', paths[0], paths[1]], true)
    return git(['merge-file', '-p', paths[0], paths[2], paths[1]])
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

function merge(local, base, next) {
  if (local === null) return next
  if (lf(local) === lf(next) || lf(base) === lf(next)) return local
  check(base !== undefined, '没有基线，请核对旧版或手动合并')
  const result = lf(local) === lf(base) ? lf(next) : compare(lf(local), lf(next), lf(base))
  return local.includes('\r\n') ? result.replaceAll('\n', '\r\n') : result
}

function plan(home, role, state, options) {
  const files = layout(role)
  const old = !state && options.from ? legacy(options.from, [...files.values()]) : new Map()
  const resolved = new Set(options.resolved)
  const sync = new Set(options.sync)
  const changes = []
  const upstream = {}
  const installed = {}
  const conflicts = []
  function stage(file, before, after) {
    if (before !== after) changes.push({ file, before, after })
  }

  for (const [file, src] of files) {
    const template = read(repo, src)
    check(template, '缺少模板 ' + src)
    const next = upstream[file] = lf(render(file, template))
    const base = state ? state.upstream[file] : lf(render(file, old.get(src)))
    if (state) check(typeof base === 'string' && typeof state.installed[file] === 'string',
      '安装记录缺失 ' + file)
    const local = read(home, file)
    let result
    try {
      if (!state && options['init-soul'] && file === 'SOUL.md') {
        console.log('以岗位模板替换初始 SOUL.md')
        result = next
      } else if (resolved.delete(file)) {
        check(local, '手动合并后文件不能为空')
        console.log('采用手动合并', file)
        result = local
      } else {
        check(!state || local !== null || hash(base) === state.installed[file],
          '已定制的源文件缺失，请先从副本或备份恢复')
        result = merge(local, base, next)
      }
    } catch (error) {
      conflicts.push(file + ' ← ' + src + '  ' + error.message)
      if (options.diff) console.log(file, '本地与模板对比（未合并）', compare(local, next))
      continue
    }
    if (lf(result) !== next) console.log('保留定制', file)
    installed[file] = hash(lf(result))
    stage(file, local, result)
    if (!file.startsWith('skills/')) continue
    for (const mirror of mirrors) {
      const copy = mirror + '/' + file
      if (linked(home, mirror, file.split('/')[1])) {
        if (file.endsWith('/SKILL.md')) console.log('沿用链接', copy)
        continue
      }
      const before = read(home, copy)
      const approved = sync.delete(copy)
      if (lf(before) === lf(result)) continue
      const known = state ? hash(lf(before)) === state.installed[file]
        : lf(before) === base || lf(before) === next
      if (before !== null && !approved && lf(before) !== lf(local) && !known) {
        conflicts.push(copy + ' 与源不一致，请先将定制合入 ' + file + ' 再用 --sync ' + copy)
        if (options.diff) console.log(copy, '副本与预期内容对比', compare(before, result))
        continue
      }
      stage(copy, before, result)
    }
  }
  if (conflicts.length) throw new Error('冲突，未写入：\n' + conflicts.join('\n'))
  check(!resolved.size && !sync.size, '未匹配的参数 ' + [...resolved, ...sync].join(', '))
  stage(record, read(home, record), json({ version: 1, role, upstream, installed }))
  return changes
}

function restore(home, id) {
  check(/^[0-9a-f-]{36}$/.test(id), '备份 ID 无效')
  const data = read(home, meta + '/backups/' + id + '.json')
  check(data, '找不到备份')
  const { role, entries } = JSON.parse(data)
  const allowed = new Set([record])
  for (const file of layout(role).keys()) {
    allowed.add(file)
    if (file.startsWith('skills/'))
      for (const mirror of mirrors) allowed.add(mirror + '/' + file)
  }
  const changes = []
  for (const { file, before, afterHash } of entries) {
    check(allowed.delete(file) && (before === null || typeof before === 'string'), '备份条目无效')
    const now = read(home, file)
    if (now === before) continue
    check(hash(now) === afterHash, '备份后有新改动，请先另存并核对 ' + file)
    changes.push({ file, before: now, after: before })
  }
  return { role, changes }
}

function save(home, { file, before, after }) {
  check(read(home, file) === before, '文件已变化 ' + file)
  const target = path.join(home, file)
  if (after === null) return fs.unlinkSync(target)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  const temp = target + '.' + randomUUID()
  fs.writeFileSync(temp, after, { flag: 'wx', mode: 0o600 })
  try {
    fs.renameSync(temp, target)
  } catch (error) {
    fs.unlinkSync(temp)
    throw error
  }
}

function apply(home, role, changes) {
  const id = randomUUID()
  const entries = changes.map(({ file, before, after }) => ({ file, before, afterHash: hash(after) }))
  const backup = meta + '/backups/' + id + '.json'
  save(home, { file: backup, before: null, after: json({ role, entries }) })
  console.log('备份 ID', id)
  for (const change of changes) save(home, change)
  console.log('完成')
}

function main() {
  const { positionals, values } = parseArgs({ allowPositionals: true, options: {
    apply: { type: 'boolean' }, diff: { type: 'boolean' }, from: { type: 'string' },
    resolved: { type: 'string', multiple: true }, sync: { type: 'string', multiple: true },
    'init-soul': { type: 'boolean' }, help: { type: 'boolean' }
  } })
  if (values.help) return console.log(usage)
  const [action, dir, arg] = positionals
  check(['install', 'update', 'restore'].includes(action) && dir &&
    positionals.length === (action === 'update' ? 2 : 3), usage)
  check(fs.lstatSync(path.resolve(dir)).isDirectory(), '请指定 Bot home 实体目录')
  const home = fs.realpathSync(dir)
  const outside = (a, b) => {
    const rel = path.relative(a, b)
    return rel === '..' || rel.startsWith('..' + path.sep) || path.isAbsolute(rel)
  }
  check(home !== path.parse(home).root && path.relative(homedir(), home) !== '' &&
    outside(repo, home) && outside(home, repo),
    '请指定仓库之外的 Bot home')
  if (values['init-soul'] || values.from !== undefined)
    check(action === 'install' && Boolean(values['init-soul']) !== Boolean(values.from), usage)
  console.log(values.apply ? '执行' : '预览', home)
  let role, changes
  if (action === 'restore') {
    check(!values.from && !values.sync && !values.resolved, usage)
    const restored = restore(home, arg)
    role = restored.role
    changes = restored.changes
  } else {
    const raw = read(home, record)
    const state = raw === null ? null : JSON.parse(raw)
    if (raw !== null) check(state?.version === 1 && state.upstream && state.installed, '安装记录无效')
    if (action === 'update') check(state, '无记录，请先 install 并指定岗位')
    if (state) check(!arg || arg === state.role, '岗位与记录不一致')
    if (state && (values.from || values['init-soul'])) console.log('已有安装记录，忽略首次安装参数')
    role = arg ?? state.role
    changes = plan(home, role, state, values)
  }
  if (!changes.length) return console.log('无变化')
  for (const { file, before, after } of changes) {
    console.log(before === null ? '新增' : after === null ? '移除' : '更新', file)
    if (values.diff && file !== record) console.log(compare(before, after))
  }
  if (values.apply) apply(home, role, changes)
  else console.log('确认后加 --apply 执行')
}

try {
  main()
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
