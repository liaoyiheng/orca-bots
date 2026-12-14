import test from 'node:test'
import assert from 'node:assert/strict'
import * as fs from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync, spawnSync } from 'node:child_process'

const repo = dirname(fileURLToPath(import.meta.url))
const team = 'skills/orca-team-workflow/'
const settings = team + 'references/worker-settings.md'
const skill = 'skills/qa/SKILL.md'
const copy = '.agents/' + skill
const read = (root, file) => fs.readFileSync(join(root, file), 'utf8')
function write(root, file, text) {
  fs.mkdirSync(dirname(join(root, file)), { recursive: true })
  fs.writeFileSync(join(root, file), text)
}
function link(root, file, target) {
  fs.mkdirSync(dirname(join(root, file)), { recursive: true })
  fs.symlinkSync(target, join(root, file), 'junction')
}

function fixture(t, source = repo) {
  const home = fs.mkdtempSync(join(tmpdir(), '模拟 Bot-'))
  t.after(() => fs.rmSync(home, { recursive: true, force: true }))
  function run(action, ...args) {
    const { status, stdout, stderr } = spawnSync(process.execPath,
      [join(source, 'bot.mjs'), action, home, ...args], { encoding: 'utf8' })
    return { status, output: stdout + stderr }
  }
  function expect(status, args) {
    const result = run(...args)
    assert.equal(result.status, status, result.output)
    return result.output
  }
  return { home, ok: (...args) => expect(0, args), fail: (...args) => expect(1, args) }
}

function links(root, file) {
  const text = read(root, file).replace(/```[\s\S]*?```/g, '')
  for (const [, url] of text.matchAll(/\]\(([^)]+)\)/g)) {
    if (url.startsWith('https://')) continue
    const [target, anchor] = url.split('#')
    const path = target ? resolve(root, dirname(file), target) : join(root, file)
    if (!anchor && fs.statSync(path).isDirectory()) continue
    const content = fs.readFileSync(path, 'utf8')
    if (anchor) assert.ok(content.split(/\r?\n/).some(line =>
      line.replace(/^#+ /, '').toLowerCase().replaceAll(' ', '-') === anchor), url)
  }
}

test('all roles, references, Worker routing and repeat installs', t => {
  const roles = fs.readdirSync(join(repo, 'roles'))
  assert.equal(roles.length, 18)
  for (const name of ['README.md', 'ORCA-LINKS.md']) links(repo, name)
  const workers = ['coder', 'investigator', 'reviewer', 'runner', 'scout', 'ui']
  for (const name of workers) links(repo, 'workers/' + name + '.md')
  for (const role of roles) {
    const { home, ok } = fixture(t)
    ok('install', role)
    assert.deepEqual(fs.readdirSync(home), [])
    ok('install', role, '--apply')
    assert.match(read(home, 'SOUL.md'), /按差异复测/)
    assert.ok(read(home, 'SOUL.md').includes('skills/orca-team-workflow/SKILL.md'))
    assert.ok(read(home, 'skills/' + role + '/SKILL.md').includes('name: ' + role + '\n'))
    assert.match(read(home, 'skills/' + role + '/SKILL.md'), /参与条件与交接/)
    const flow = read(home, team + 'SKILL.md')
    for (const rule of ['合单', '最多 3 个', '软预算', '续派原 Worker', '保留命令退出码', '按缺口补验', 'PM 汇总一次'])
      assert.ok(flow.includes(rule), rule)
    const routing = read(home, settings)
    assert.match(routing, /magpie\/group\/code/)
    assert.match(routing, /gemini-4-neon-medium/)
    assert.deepEqual(fs.readdirSync(join(home, 'workers')).sort(), workers.map(w => w + '.md'))
    for (const worker of workers) {
      assert.ok(routing.includes('`' + worker + '`'))
      assert.match(read(home, 'workers/' + worker + '.md'), /读取和输出指引/)
    }
    for (const file of Object.keys(JSON.parse(read(home, '.orca-bots/state.json')).upstream)) {
      links(home, file)
      if (file.startsWith('skills/')) {
        for (const mirror of ['.claude/', '.agents/']) assert.equal(read(home, mirror + file), read(home, file))
      }
    }
    assert.match(ok('install', role, '--apply'), /无变化/)
    assert.match(ok('update', '--apply'), /无变化/)
    assert.equal(fs.readdirSync(join(home, '.orca-bots/backups')).length, 1)
  }
})

test('pre-installer Git version, project edits, stale copy, junction and restore', t => {
  const { home, ok, fail } = fixture(t)
  const old = name => execFileSync('git', ['show', '4b0aa87:roles/qa/' + name],
    { cwd: repo, encoding: 'utf8' })
  const soul = old('SOUL.md').replace('# 质量验证', '# 项目验收负责人')
  write(home, 'SOUL.md', soul)
  write(home, skill, old(skill))
  write(home, copy, old(skill))
  link(home, '.claude/skills/qa', join(home, 'skills/qa'))
  const untouched = ['memory/log.md', 'skills/extra/SKILL.md', '.agents/skills/extra/file',
    'AGENTS.md', 'CLAUDE.md', '.claude/skills/manifest.json', 'MEMORY.md']
  for (const file of untouched) write(home, file, 'keep')
  assert.match(fail('install', 'qa', '--apply'), /没有基线/)
  assert.equal(read(home, 'SOUL.md'), soul)
  const args = ['install', 'qa', '--from', '4b0aa87']
  assert.match(ok(...args, '--diff'), /按差异复测/)
  assert.ok(!fs.existsSync(join(home, '.orca-bots')))
  const id = ok(...args, '--apply').match(/备份 ID (\S+)/)[1]
  assert.match(ok(...args, '--apply'), /无变化/)
  assert.match(read(home, 'SOUL.md'), /项目验收负责人/)
  assert.match(read(home, 'SOUL.md'), /按差异复测/)
  assert.doesNotMatch(read(home, 'SOUL.md'), /gemini-4/)
  assert.match(read(home, copy), /参与条件与交接/)
  assert.equal(read(home, copy), read(home, '.claude/' + skill))
  assert.match(ok('update'), /无变化/)
  ok('restore', id, '--apply')
  assert.equal(read(home, 'SOUL.md'), soul)
  assert.equal(read(home, copy), old(skill))
  assert.ok(fs.lstatSync(join(home, '.claude/skills/qa')).isSymbolicLink())
  for (const file of untouched) assert.equal(read(home, file), 'keep')
  assert.ok(!fs.existsSync(join(home, settings)))
  assert.match(ok('restore', id), /无变化/)
  ok(...args, '--apply')
  assert.match(ok('update'), /无变化/)
})

test('unregistered and independently customized copies require explicit adoption', t => {
  const { home, ok, fail } = fixture(t)
  write(home, 'SOUL.md', '定制职责\n' + read(repo, 'roles/qa/SOUL.md'))
  write(home, settings, '项目派单配置\n' + read(repo, 'common/' + settings))
  write(home, '.agents/' + settings, '未知来源的派单配置')
  const args = ['install', 'qa', '--resolved', 'SOUL.md', '--resolved', settings]
  assert.match(fail(...args, '--diff'), /未知来源的派单配置/)
  assert.match(fail(...args, '--apply'), /--sync/)
  assert.ok(!fs.existsSync(join(home, '.orca-bots')))
  const id = ok(...args, '--sync', '.agents/' + settings, '--apply').match(/备份 ID (\S+)/)[1]
  assert.match(read(home, '.agents/' + settings), /项目派单配置/)
  assert.match(read(home, 'SOUL.md'), /定制职责/)
  assert.match(ok('update'), /无变化/)
  ok('restore', id, '--apply')
  assert.equal(read(home, '.agents/' + settings), '未知来源的派单配置')
})

test('three-way merge, conflicting edits, mirror-only customization, guarded rollback', t => {
  const { home: source } = fixture(t)
  for (const name of ['bot.mjs', 'roles/qa', 'workers', 'common'])
    fs.cpSync(join(repo, name), join(source, name), { recursive: true })
  const { home, ok, fail } = fixture(t, source)
  link(home, '.claude/skills', join(home, 'skills'))
  ok('install', 'qa', '--apply')
  const profile = team + 'references/project-profile.md'
  for (const file of ['SOUL.md', settings, profile, skill]) {
    write(home, file, read(home, file).replace(/^# /m, '# 定制 '))
    const src = file.startsWith(team) ? 'common/' + file : 'roles/qa/' + file
    write(source, src, read(source, src) + '\n上游新增规则\n')
  }
  const id = ok('update', '--apply').match(/备份 ID (\S+)/)[1]
  for (const file of ['SOUL.md', settings, profile, skill, '.agents/' + settings, '.claude/' + profile])
    assert.match(read(home, file), /定制 [\s\S]*上游新增规则/)
  assert.match(ok('update', '--apply'), /无变化/)
  write(home, copy, '单独修改')
  assert.match(fail('restore', id, '--apply'), /备份后有新改动/)
  assert.match(fail('update', '--apply'), /--sync/)
  assert.equal(read(home, copy), '单独修改')
  ok('update', '--sync', copy, '--apply')
  assert.equal(read(home, copy), read(home, skill))
  const local = read(home, settings).replaceAll('magpie/group/code', 'team-model')
  write(home, settings, local)
  write(source, 'common/' + settings, read(source, 'common/' + settings).replaceAll('magpie/group/code', 'new-model'))
  assert.match(fail('update', '--apply'), /冲突/)
  assert.equal(read(home, settings), local)
  ok('update', '--resolved', settings, '--apply')
  assert.equal(read(home, '.agents/' + settings), local)
  assert.match(ok('update'), /无变化/)
})

test('explicit starter replacement, unsafe links and unexpected restore paths', t => {
  const { home: external } = fixture(t)
  for (const file of ['skills', '.agents/skills/qa', '.claude', '.orca-bots/backups', 'workers']) {
    const { home, fail } = fixture(t)
    link(home, file, external)
    assert.match(fail('install', 'qa', '--apply'), /链接/)
    assert.deepEqual(fs.readdirSync(external), [])
    assert.ok(!fs.existsSync(join(home, 'SOUL.md')))
  }
  const { home, ok, fail } = fixture(t)
  write(home, 'SOUL.md', 'starter')
  fail('install', '../qa', '--apply')
  fail('install', 'qa', '--apply')
  const id = ok('install', 'qa', '--init-soul', '--apply').match(/备份 ID (\S+)/)[1]
  assert.match(ok('install', 'qa', '--init-soul', '--apply'), /无变化/)
  fail('install', 'firmware', '--apply')
  const backup = '.orca-bots/backups/' + id + '.json'
  const data = JSON.parse(read(home, backup))
  data.entries.push({ file: 'MEMORY.md', before: 'bad', afterHash: null })
  write(home, backup, JSON.stringify(data))
  assert.match(fail('restore', id, '--apply'), /条目无效/)
  assert.ok(!fs.existsSync(join(home, 'MEMORY.md')))
})
