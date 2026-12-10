<script lang="ts">
    import { router, usePage } from '@inertiajs/svelte'
    import type { SharedProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'

    /** The team the user works in, and a menu to switch to another of theirs. */
    const page = usePage<SharedProps>()

    const switchTo = (event: Event & { currentTarget: HTMLSelectElement }) =>
        router.put(routes.currentTeam.update.url(), { team: Number(event.currentTarget.value) }, { preserveScroll: true })
</script>

{#if page.props.teams !== null}
    <select
        aria-label="Team"
        value={page.props.teams.current.id}
        class="rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        onchange={switchTo}
    >
        {#each page.props.teams.all as team (team.id)}
            <option value={team.id}>{team.name}</option>
        {/each}
    </select>
{/if}
