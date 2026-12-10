<script lang="ts">
    /** The document's title: the page's own, then the application's name. */
    let { title }: { title: string } = $props()

    const appName = import.meta.env.VITE_APP_NAME || 'Mimar'
</script>

<svelte:head>
    <title>{title ? `${title} · ${appName}` : appName}</title>
</svelte:head>
