#!/usr/bin/env node
/**
 * Report-only: push a status pack into Figma Console Monitor when present.
 * Never edit, commit, or ship the monitor app from design-system ops.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { spawnSync } from 'node:child_process'
import { ROOT, fail, laneEnabled, ok, profile, skip } from './_shared.mjs'

const require = createRequire(import.meta.url)

function resolveMonitorRoot() {
  const envName = profile.monitor?.rootEnv || 'FIGMA_CONSOLE_MONITOR_ROOT'
  const fromEnv = process.env[envName]
  if (fromEnv && fs.existsSync(path.join(fromEnv, 'lib', 'sync-system-status.js'))) {
    return path.resolve(fromEnv)
  }
  const sibling = path.resolve(ROOT, '..', profile.monitor?.siblingName || 'figma-console-monitor')
  if (fs.existsSync(path.join(sibling, 'lib', 'sync-system-status.js'))) return sibling
  return null
}

export function reportMonitorStatus({ quiet = false } = {}) {
  if (!laneEnabled('monitor')) {
    if (!quiet) skip('monitor lane disabled')
    return { ok: true, skipped: true, reason: 'lane-disabled' }
  }
  const monitorRoot = resolveMonitorRoot()
  if (!monitorRoot) {
    if (!quiet) {
      fail(
        'Figma Console Monitor not found — skipped (set FIGMA_CONSOLE_MONITOR_ROOT or sibling figma-console-monitor)',
      )
    }
    return { ok: false, skipped: true, reason: 'monitor-missing' }
  }
  try {
    const { sync } = require(path.join(monitorRoot, 'lib', 'sync-system-status.js'))
    const { summary, outs } = sync({ dsRoot: ROOT, sdsRoot: ROOT })
    if (!quiet) {
      ok(
        `reported System Status to Figma Console Monitor (${summary.agreeCount}/${summary.total} agree · ${summary.driftCount} drift)`,
      )
    }
    return { ok: true, summary, outs, monitorRoot }
  } catch (err) {
    const result = spawnSync(
      process.execPath,
      ['scripts/sync-simple-ds-status.mjs'],
      {
        cwd: monitorRoot,
        encoding: 'utf8',
        env: { ...process.env, DS_ROOT: ROOT, SIMPLE_DS_ROOT: ROOT },
      },
    )
    if (result.status === 0) {
      if (!quiet) ok('reported System Status to Figma Console Monitor (spawn sync)')
      return { ok: true, spawned: true, monitorRoot }
    }
    if (!quiet) fail(`Could not report to monitor: ${String(err?.message || err).slice(0, 200)}`)
    return { ok: false, error: String(err?.message || err) }
  }
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href

if (isDirectRun) {
  const result = reportMonitorStatus()
  process.exit(result.ok || result.skipped ? 0 : 1)
}
