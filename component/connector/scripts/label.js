function main(input,sdk) {
  const result = sdk.storage.query('tags',{ids:[input.document],limit:1})
  const prior = result.items[0]
  if (prior && (prior.documentVersion !== input.version || prior.name !== input.name)) throw new Error('This copy has changed')
  const row = {id:input.document,documentVersion:input.version,name:input.name,tag:input.tag.trim()}
  if (!row.tag) throw new Error('Enter a label')
  if (prior) row.version = prior.version
  return sdk.proposals.create('labels',[row],result.revision)
}
