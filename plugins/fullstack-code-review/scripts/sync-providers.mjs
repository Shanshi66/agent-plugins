import { execFileSync } from 'node:child_process'
import {
  cpSync, lstatSync, mkdirSync, mkdtempSync,
  readFileSync, renameSync, rmSync,
} from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../skills/code-review/', import.meta.url))
const { providers } = JSON.parse(readFileSync(join(root, 'provider.json'), 'utf8'))
const ids = new Set()
const targets = new Set()

for (const { id, repository, ref, source, target } of providers) {
  if (typeof id !== 'string' || !id || ids.has(id) || targets.has(target)) {
    throw new Error(`Missing or duplicate provider ID or target: ${id} (${target})`)
  }
  if (new URL(repository).protocol !== 'https:' || !/^[0-9a-f]{40}$/.test(ref)) {
    throw new Error(`${id}: expected an HTTPS repository and a full commit SHA`)
  }
  if (typeof source !== 'string' || !source.split('/').every(part => /^\.?[\w-][\w.-]*$/.test(part))) {
    throw new Error(`${id}: invalid source path`)
  }
  if (typeof target !== 'string' || !/^provider\/[a-z0-9][a-z0-9-]*$/.test(target)) {
    throw new Error(`${id}: expected target provider/<name>`)
  }
  ids.add(id)
  targets.add(target)
}

const directory = join(root, 'provider')
mkdirSync(directory, { recursive: true })
if (!lstatSync(directory).isDirectory()) throw new Error('Expected a local provider directory')

const temp = mkdtempSync(join(directory, '.sync-'))
const checkouts = new Map()

function stage({ id, repository, ref, source, target }) {
  const key = `${repository}@${ref}`
  if (!checkouts.has(key)) {
    const cwd = mkdtempSync(join(temp, 'repo-'))
    execFileSync('git', ['init', '--quiet'], { cwd })
    execFileSync('git', ['fetch', '--quiet', '--depth=1', '--no-tags', repository, ref], { cwd })
    checkouts.set(key, cwd)
  }

  const cwd = checkouts.get(key)
  execFileSync('git', [
    'restore', `--source=${ref}`, '--', source, ':(exclude,glob,icase)**/README*',
  ], { cwd })
  const staged = join(temp, target)
  cpSync(join(cwd, source), staged, {
    recursive: true,
    filter(path) {
      if (lstatSync(path).isSymbolicLink()) throw new Error(`${id}: unsupported symlink ${path}`)
      return true
    },
  })
  if (!lstatSync(join(staged, 'SKILL.md'), { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`${id}: missing SKILL.md`)
  }
}

try {
  // Finish all downloads and checks before replacing any installed skill.
  for (const provider of providers) stage(provider)
  for (const { id, ref, target } of providers) {
    const dest = join(root, target)
    rmSync(dest, { recursive: true, force: true })
    renameSync(join(temp, target), dest)
    console.log(`Synced ${id}@${ref.slice(0, 12)} -> ${target}`)
  }
} finally {
  rmSync(temp, { recursive: true, force: true })
}
