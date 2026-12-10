<script lang="ts">
    import { Link, usePage } from '@inertiajs/svelte'
    import type { SharedProps } from 'mimarjs/client'
    import type { Snippet } from 'svelte'
    import { routes } from 'app/generated/routes'
    import Head from 'app/resources/js/components/Head.svelte'
    import Logo from 'app/resources/js/components/Logo.svelte'

    interface Props {
        title: string
        description: string
        /** Below the card, such as a link to the other form. */
        footer?: Snippet
        children: Snippet
    }

    /** The pages for signing up and in: a card in the middle of the page. */
    let { title, description, footer, children }: Props = $props()

    const page = usePage<SharedProps>()
</script>

<div class="flex min-h-dvh flex-col items-center justify-center gap-6 bg-zinc-50 p-6 text-zinc-900 dark:bg-zinc-950 dark:text-white">
    <Head {title} />
    <Link href={routes.welcome.show()} class="flex items-center gap-2 font-semibold">
        <Logo class="size-8 text-zinc-900 dark:text-white" />
        {page.props.name}
    </Link>
    <main class="w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-8 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div class="mb-6 text-center">
            <h1 class="text-xl font-semibold">{title}</h1>
            <p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
        </div>
        {@render children()}
    </main>
    {#if footer !== undefined}
        <p class="text-sm text-zinc-600 dark:text-zinc-400">{@render footer()}</p>
    {/if}
</div>
