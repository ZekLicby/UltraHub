import { spawnSync } from 'node:child_process'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const lowerDrive = (path: string) => path.replace(/^[A-Z]:/, (drive) => drive.toLowerCase())

describe('vitest launcher', () => {
  it.runIf(process.platform === 'win32')('runs the tests from a path with a lowercase drive letter', () => {
    const root = process.cwd()
    const { status, stdout, stderr } = spawnSync(
      process.execPath,
      [resolve(root, 'scripts/run-vitest.mjs'), 'run', '--config', 'vitest.unit.config.ts', 'bookStatus'],
      { cwd: lowerDrive(root), encoding: 'utf8' },
    )

    expect(status, stdout + stderr).toBe(0)
  }, 30_000)
})
