import test from 'node:test'
import assert from 'node:assert/strict'
import manifest from '../component/component.json' with {type:'json'}
import connector from '../component/connector/documents.json' with {type:'json'}
import page from '../component/views/library.json' with {type:'json'}
import fixture from './fixtures/library.json' with {type:'json'}
import { readFileSync } from 'node:fs'

test('Document reads are isolated from the optional label dataset', () => {
  for (const request of [...page.dataSources,...page.actions.slice(0,2)]) {
    const op = connector.operations.find(o=>o.id===request.operation)
    assert.deepEqual(op.effects,['read'])
    assert.deepEqual(op.execution,{adapter:'storage',action:'documents',slot:'documents'})
    assert.deepEqual(op.availability,op.id==='search'?['view','agent']:['view'])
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

import {runInNewContext} from 'node:vm'
test('Labels are versioned and do not alter the original copy',()=>{
  const source=readFileSync('component/connector/scripts/label.js','utf8')
  const input={document:'1b3f2ab5-740d-42b2-bfb4-ec14ac72dc4a',name:'Lecture.pdf',version:2,tag:'review'}
  function label(items) {
    const sdk={storage:{query(op,args){
      assert.equal(op,'tags')
      assert.equal(args.ids[0],input.document)
      return {items,revision:23}
    }},proposals:{create:(collection,records,revision)=>({collection,records,revision})}}
    return runInNewContext(source+'\nmain(input,sdk)',{input,sdk},{timeout:1000})
  }
  const result=label([])
  assert.equal(result.records[0].id,input.document)
  assert.equal(result.records[0].documentVersion,2)
  assert.equal(result.revision,23)
  assert.equal(label([{...result.records[0],version:4}]).records[0].version,4)
  assert.throws(()=>label([{...result.records[0],documentVersion:3}]),/changed/)
})
