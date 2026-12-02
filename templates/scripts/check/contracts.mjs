#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import {
  contractsDir,
  componentsFileKey,
  fail,
  laneEnabled,
  loadContracts,
  ok,
  profile,
  skip,
} from './_shared.mjs'

if (!laneEnabled('contracts')) {
  skip('contracts lane disabled in ds.profile.json')
  process.exit(0)
}

const schemaPath = path.join(contractsDir(), 'schema.json')
let failed = 0

if (!fs.existsSync(schemaPath)) {
  fail(`missing contracts schema at ${schemaPath}`)
  failed++
} else {
  ok(`schema.json present`)
}

const contracts = loadContracts()
const expectedKey = componentsFileKey()

for (const c of contracts) {
  const rel = path.basename(c.file)
  if (!c.name) {
    fail(`${rel}: missing name`)
    failed++
  }
  if (!c.figma?.source || !['figma', 'code'].includes(c.figma.source)) {
    fail(`${rel}: figma.source must be figma|code`)
    failed++
  }
  if (c.figma?.source === 'figma') {
    if (!c.figma.nodeId || !/^\d+:\d+$/.test(c.figma.nodeId)) {
      fail(`${rel}: figma.nodeId required`)
      failed++
    }
    if (expectedKey && c.figma.fileKey && c.figma.fileKey !== expectedKey) {
      fail(`${rel}: figma.fileKey ${c.figma.fileKey} != profile ${expectedKey}`)
      failed++
    }
  }
  if (!c.docs?.summary) {
    fail(`${rel}: docs.summary required`)
    failed++
  }
}

if (contracts.length === 0) {
  skip(`no .contract.json files yet (${profile.maturity || 'unknown'} maturity)`)
} else {
  ok(`${contracts.length} contracts validated against basic ops rules`)
}

process.exit(failed ? 1 : 0)
