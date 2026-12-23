import { execFileSync } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'

/** Publishes dist/ to the gh-pages branch, which GitHub Pages serves. The branch only ever holds the latest build. */
const DIST = 'dist'

const git = (...args: Array<string>) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const gitInDist = (...args: Array<string>) => execFileSync('git', ['-C', DIST, ...args], { stdio: 'inherit' })

const remote = git('remote', 'get-url', 'origin')
const name = git('config', 'user.name')
const email = git('config', 'user.email')

// Without this file GitHub runs the build through Jekyll.
writeFileSync(`${DIST}/.nojekyll`, '')

rmSync(`${DIST}/.git`, { recursive: true, force: true })
gitInDist('init', '-q', '-b', 'gh-pages')
gitInDist('add', '-A')
gitInDist('-c', `user.name=${name}`, '-c', `user.email=${email}`, 'commit', '-q', '-m', 'Deploy website')
gitInDist('push', '--force', remote, 'gh-pages')
rmSync(`${DIST}/.git`, { recursive: true, force: true })
