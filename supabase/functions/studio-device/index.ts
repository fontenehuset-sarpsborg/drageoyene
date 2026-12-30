import {handler} from './device.mjs'

// The proxy never needs an app secret, a database key or a personal access token.
Deno.serve(handler(
  Deno.env.get('STUDIO_GITHUB_CLIENT_ID'),
  fetch,
  Deno.env.get('STUDIO_GITHUB_REPOSITORY_ID')
))
