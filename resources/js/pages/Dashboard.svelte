<script lang="ts">
    import type { PageProps } from 'mimarjs/client'
    import type { show } from 'app/http/handlers/dashboard'
    import Status from 'app/resources/js/components/Status.svelte'
    import AppLayout from 'app/resources/js/layouts/AppLayout.svelte'

    let { auth, flash }: PageProps<typeof show> = $props()
</script>

<AppLayout title="Dashboard">
    <h1 class="text-2xl font-semibold">Dashboard</h1>
    {#if flash.status !== null}
        <div class="mt-6">
            <Status>{flash.status}</Status>
        </div>
    {/if}
    <div class="mt-6 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <p>
            You are signed in as <strong>{auth.user?.name}</strong>.
        </p>
        <p class="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            This page is <code class="font-mono">resources/js/pages/Dashboard.svelte</code>, rendered by
            <code class="font-mono">app/http/handlers/dashboard.ts</code>.
        </p>
    </div>
</AppLayout>
