import { readFile } from 'node:fs/promises'
import { describe, expect, it } from 'vitest'

// Phase 1 completion criteria: specs/2026-12-06-hello-hono/validation.md

async function readJson<T>(path: string): Promise<T> {
  return JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8')) as T
}

describe('project configuration', () => {
  it('pins hono to an exact version (criterion 4)', async () => {
    const pkg = await readJson<{ dependencies: Record<string, string> }>('../package.json')

    expect(pkg.dependencies.hono).toMatch(/^\d+\.\d+\.\d+$/)
  })

  it('enables strict TypeScript (criterion 5)', async () => {
    const tsconfig = await readJson<{ compilerOptions: { strict?: boolean } }>('../tsconfig.json')

    expect(tsconfig.compilerOptions.strict).toBe(true)
  })
})
