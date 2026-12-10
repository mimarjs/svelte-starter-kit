// The server's entry point, for INERTIA_SSR=true: Inertia's createServer() around Svelte's renderer. The mimar() Vite
// plugin makes createServer() hand back the render function instead of starting a server of its own.
import { createInertiaApp } from '@inertiajs/svelte'
import createServer from '@inertiajs/svelte/server'
import { render } from 'svelte/server'
import { page } from 'app/resources/js/pages.ts'

export default createServer((initial) =>
    createInertiaApp({
        page: initial,
        resolve: page,
        setup: ({ App, props }) => render(App, { props }),
    }),
)
