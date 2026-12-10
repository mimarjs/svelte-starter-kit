<script lang="ts">
    import { Link } from '@inertiajs/svelte'
    import type { ComponentProps } from 'svelte'

    /** A link in running text. */
    let { class: className = '', ...props }: ComponentProps<typeof Link> = $props()
</script>

<Link
    class="text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-current dark:text-white dark:decoration-zinc-600 {className}"
    {...props}
/>
