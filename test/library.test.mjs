import test from 'node:test'
import assert from 'node:assert/strict'
import manifest from '../component/component.json' with {type:'json'}
import connector from '../component/connector/documents.json' with {type:'json'}
import page from '../component/views/library.json' with {type:'json'}
import fixture from './fixtures/library.json' with {type:'json'}
import { readFileSync } from 'node:fs'

test('Every page request is a declared local document read', () => {
  for (const request of [...page.dataSources,...page.actions]) {
    const op = connector.operations.find(o=>o.id===request.operation)
    assert.deepEqual(op.effects,['read'])
    assert.deepEqual(op.execution,{adapter:'storage',action:'documents'})
    assert.deepEqual(op.availability,['view'])
  }
  assert.equal(page.actions[0].input.query,'$state.query')
  assert.equal(page.layout[2].source,'copies')
  for(const field of page.layout[2].fields) assert.ok(field in fixture.copies.items[0])
})
test('Review requires the same installation and distinguishes missing evidence',()=>{
  const skill = manifest.skills[0]
  assert.deepEqual(skill.requires,['connector:'+manifest.connectors[0].id])
  assert.match(readFileSync('component/'+skill.entry,'utf8'), /missing evidence/)
})

test('Only an explicit versioned read requests a preview',()=>{
  assert.deepEqual(page.actions.find(a=>a.operation==='preview').input,{document:'$row.id',version:'$row.version'})
  assert.deepEqual(page.dataSources.map(a=>a.operation),['list'])
  assert.equal(page.layout[0].action,'find')
  assert.ok(page.layout.some(control=>control.documents===true))
})
