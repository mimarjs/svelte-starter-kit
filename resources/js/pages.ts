// The page components, by the name a handler renders: inertia.render('Auth/Login') is pages/Auth/Login.svelte.
import type { ResolvedComponent } from '@inertiajs/svelte'

const pages = import.meta.glob<ResolvedComponent>('./pages/**/*.svelte', { eager: true })

export function page(name: string): ResolvedComponent {
    const found = pages[`./pages/${name}.svelte`]
    if (found === undefined) throw new Error(`There is no page ${name}: add resources/js/pages/${name}.svelte.`)
    return found
}
