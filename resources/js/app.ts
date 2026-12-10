// The browser's entry point: Inertia's client, with the pages in resources/js/pages.
import { createInertiaApp } from '@inertiajs/svelte'
import { hydrate, mount } from 'svelte'
import { page } from 'app/resources/js/pages.ts'

void createInertiaApp({
    resolve: page,
    setup({ el, App, props }) {
        if (el === null) return
        // A page rendered on the server is hydrated: Svelte takes over its markup instead of rendering it again.
        if (el.hasAttribute('data-server-rendered')) hydrate(App, { target: el, props })
        else mount(App, { target: el, props })
    },
    progress: { color: '#71717a' },
})
