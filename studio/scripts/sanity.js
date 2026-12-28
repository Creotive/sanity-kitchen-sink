// Runs the Sanity CLI with whatever Node flags this Studio version needs.
//
// The Studio bundles with webpack 4, which hashes with MD4. OpenSSL 3 (Node 17
// and later) no longer offers MD4 by default, so the build fails with
// "digital envelope routines::unsupported". Older Node versions refuse to start
// when they see the flag, hence the check instead of a fixed NODE_OPTIONS.
const {spawn} = require('child_process')

const LEGACY_FLAG = '--openssl-legacy-provider'
const env = Object.assign({}, process.env)

if (process.allowedNodeEnvironmentFlags.has(LEGACY_FLAG)) {
  env.NODE_OPTIONS = [env.NODE_OPTIONS, LEGACY_FLAG].filter(Boolean).join(' ')
}

const cli = require.resolve('@sanity/cli/bin/sanity')
const child = spawn(process.execPath, [cli].concat(process.argv.slice(2)), {
  env,
  stdio: 'inherit'
})

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
  } else {
    process.exit(code)
  }
})
