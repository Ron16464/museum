// Backwards-compat shim: delegate to the new middleware implementation.
// Next.js will invoke src/middleware.ts; this file is kept only for compatibility.
export { middleware } from './middleware'
export { config } from './middleware'
