// npm run live
// Checks that the website builds, then saves your changes to GitHub.
// Vercel sees the push and updates the public website.
import { execFileSync } from 'node:child_process'

const run = (program, ...args) => execFileSync(program, args, { stdio: 'inherit' })
const read = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const stop = (message) => {
  console.error(`\n${message}`)
  process.exit(1)
}

try {
  run(process.execPath, 'node_modules/vite/bin/vite.js', 'build', '--logLevel', 'warn')
} catch {
  stop('Not published: the code has an error (see above). The public website has not changed.')
}

// Optional message: npm run live "Finish Article 1"
const message = process.argv.slice(2).join(' ') || 'Update website'

try {
  run('git', 'add', '--all')
  if (read('status', '--porcelain')) run('git', 'commit', '--quiet', '-m', message)
} catch {
  stop('Not published: Git could not save your changes (see above).')
}

try {
  run('git', 'push', '--quiet', 'origin', 'main')
} catch {
  stop('Your changes are saved on this computer but not published. Check your internet, then run "npm run live" again.')
}
console.log('\nSent to GitHub. The website updates in about a minute:\nhttps://religion-and-society-cst308.vercel.app')
