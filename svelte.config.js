// The Svelte compiler's options. Vite's Svelte plugin reads this file, and so does svelte-check, which `npm run check`
// points at it so that it does not load vite.config.ts: the Laravel plugin there refuses to start in CI.
/** @type {import('@sveltejs/vite-plugin-svelte').SvelteConfig} */
export default {}
