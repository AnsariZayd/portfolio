import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { badges, me, credentials, projects, research } from '../src/data.js'

const html = fs.readFileSync('dist/index.html', 'utf8')

test('the delivered HTML identifies the engineer without JavaScript', () => {
  assert.match(html, /<h1>Zayd Ansari<\/h1>/)
  assert.match(html, /Software Engineer at iLink Digital/)
  assert.match(html, /Smart India Hackathon/)
  assert.doesNotMatch(html, /Open to work|100% historical accuracy|top 2%|Co-authored publication —/)
  const person = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1])
  assert.equal(person.jobTitle, 'Software Engineer')
  assert.equal(person.alternateName, 'Zayd Ansari')
})

test('navigation targets exist and page IDs are unique', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length)
  for(const [,target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target),target)
})

test('required public files and preview exist in the production output', () => {
  for(const [,path] of html.matchAll(/(?:src|href)="\/([^"]+)"/g)) assert.ok(fs.existsSync('dist/'+path),path)
  for(const name of ['resume.pdf','architect-workflow.pdf']) {
    assert.equal(fs.readFileSync('dist/'+name).subarray(0,5).toString(),'%PDF-')
  }
  const png = fs.readFileSync('dist/og-image.png')
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1200,630])
})

test('the project index and all three interactive examples have complete content', () => {
  assert.equal(new Set(projects.map(p=>p.title)).size,projects.length)
  assert.deepEqual(projects.slice(0,3).map(p=>p.art),['agents','model','pipeline'])
  for(const p of projects.slice(0,3)){
    assert.ok(html.includes(p.title))
    assert.ok(p.task && p.answer && p.result && p.example)
    assert.equal(p.steps.length,3)
    assert.ok(p.steps.every(([title,text])=>title && text))
  }
})

test('the publication and certification links use HTTPS and verified titles', () => {
  assert.equal(research.length,4)
  for(const link of [...research.map(r=>r[3]),...credentials.map(c=>c.url),...projects.flatMap(p=>[p.gh,p.live])].filter(Boolean)) {
    assert.equal(new URL(link).protocol,'https:')
  }
  assert.equal(credentials.find(c=>c.by==='Databricks').d,'Oct 2025')
})

test('the introduction covers AI and data work and the projects offer a working example', () => {
  const lead=html.match(/<p class="lead">([^<]+)<\/p>/)[1]
  assert.match(lead,/AI applications.*data systems.*million records/)
  assert.ok(html.includes('class="flow"'))
  assert.ok(html.includes('Patent co-inventor'))
  assert.ok(html.includes('Room booking app'))
  assert.ok(html.includes('aria-label="Featured projects"'))
})

test('the profile links, evidence and certificate links are in the delivered HTML', () => {
  const coding=html.split('id="coding"')[1].split('</section>')[0]
  const person=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1])
  for(const name of ['LeetCode','HackerRank','GitHub','Kaggle']){
    const link=me.links[name]
    assert.ok(coding.includes('href="'+link+'"'))
    assert.ok(person.sameAs.includes(link))
  }
  assert.ok(coding.includes('667') && coding.includes('365 Days Badge') && coding.includes('5 stars'))
  assert.doesNotMatch(coding, /streak/i)
  assert.equal(new Set(badges.map(([,id])=>id)).size,6)
  for(const [,id] of badges) assert.ok(html.includes('https://www.hackerrank.com/certificates/'+id))
})
