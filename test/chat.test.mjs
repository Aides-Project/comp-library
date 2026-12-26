import {test} from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {cpSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import manifest from '../component/component.json' with {type:'json'}
import connector from '../component/connector/documents.json' with {type:'json'}
import view from '../component/views/library.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import cases from './fixtures/contracts-chat.json' with {type:'json'}

const [matches, empty, replacement] = cases
const [chat] = view.chat
const find = view.actions.find(action => action.operation === chat.operation)
const result = view.layout.find(node => node.type === 'result' && node.action === find.id)

test('Only Search can show a read-only list with localized labels and empty state', () => {
  assert.deepEqual(view.chat, [{
    mode:'summary', connector:'documents', operation:'search', layout:'list',
    fields:['items.name', 'items.location', 'items.text']
  }])
  assert.deepEqual(connector.operations.filter(o => o.availability.includes('agent')).map(o => o.id), ['search'])
  assert.deepEqual(chat.fields, result.fields.map(key => 'items.' + key))
  assert.deepEqual(empty.output.items, [])
  for (const locale of [en, zh]) {
    const label = marker => locale[marker.slice('@l10n:'.length)]
    assert.ok(locale['connector.documents.name'] && label(view.emptyState) && label(view.errorState))
    for (const field of result.fields) {
      assert.ok(label(result.columns[field].label))
      assert.equal(result.columns[field].format, 'text')
    }
  }
})

test('Two hits can share a copy, while reference selection stays in the versioned View', () => {
  const [first, next] = matches.output.items
  assert.equal(first.id, next.id)
  assert.equal(first.version, next.version)
  assert.notEqual(first.location, next.location)
  const [updated] = replacement.output.items
  assert.equal(updated.name, first.name)
  assert.notEqual(updated.version, first.version)
  assert.equal(result.documents, true)
  assert.deepEqual(view.actions.find(a => a.operation === 'preview').input, {
    document:'$row.id', version:'$row.version'
  })
  assert.deepEqual(find.input, {query:'$state.query'})
  assert.deepEqual(view.dataSources.map(source => source.operation), ['list'])
})

test('The shared CLI accepts the synthetic receipts and rejects malformed declarations', t => {
  const cli = process.env.AIDES_COMPONENT_CLI || '.aides-tools/cli/index.mts'
  const base = mkdtempSync(join(tmpdir(), 'library-chat-'))
  t.after(() => rmSync(base, {recursive:true, force:true}))
  const root = join(base, 'component')
  cpSync(new URL('../component', import.meta.url), root, {recursive:true})
  const run = (status, ...args) => {
    const check = spawnSync(process.execPath, [cli, ...args, '--json'], {encoding:'utf8'})
    assert.equal(check.status, status, check.stderr)
    return JSON.parse(status === 0 ? check.stdout : check.stderr)
  }
  const info = run(0, 'inspect', root)
  assert.deepEqual(info.chatPages, [manifest.views[0].entry])
  assert.equal(info.hostRequirements.chatSummary, 1)
  run(0, 'test', root, 'test/fixtures/contracts-chat.json')
  for (const [change, code] of [
    [{operation:'preview'}, 'dependency'],
    [{operation:'tag'}, 'dependency'],
    [{connector:'labels'}, 'dependency'],
    [{fields:['items.path']}, 'chat'],
    [{fields:['items.*']}, 'chat'],
    [{autoRun:true}, 'unknownField']
  ]) {
    const page = {...view, chat:[{...chat, ...change}]}
    writeFileSync(join(root, manifest.views[0].entry), JSON.stringify(page))
    const error = run(1, 'validate', root)
    assert.equal(error.code, code)
    assert.match(error.field, /views\/library\.json.*chat/)
  }
})
