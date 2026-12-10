<script lang="ts">
    import { Link, usePage } from '@inertiajs/svelte'
    import type { Snippet } from 'svelte'
    import { routes } from 'app/generated/routes'
    import AppLayout from 'app/resources/js/layouts/AppLayout.svelte'

    const sections = [
        { title: 'Profile', route: routes.settings.profile.edit },
        { title: 'Password', route: routes.settings.password.edit },
        { title: 'Two-factor authentication', route: routes.settings.twoFactor.edit }, // @two-factor
        { title: 'Teams', route: routes.settings.teams.index }, // @teams
    ]

    /** The settings pages: their sections beside the page. */
    let { title, children }: { title: string; children: Snippet } = $props()

    const page = usePage()
</script>

<AppLayout {title}>
    <h1 class="text-2xl font-semibold">Settings</h1>
    <div class="mt-6 flex flex-col gap-8 md:flex-row">
        <nav class="flex gap-1 md:w-48 md:flex-col">
            {#each sections as section (section.title)}
                <Link
                    href={section.route()}
                    class="rounded-md px-3 py-2 text-sm font-medium {page.url.startsWith(section.route.url())
                        ? 'bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-white'
                        : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'}"
                >
                    {section.title}
                </Link>
            {/each}
        </nav>
        <div class="grid max-w-xl flex-1 gap-10">{@render children()}</div>
    </div>
</AppLayout>
