<script lang="ts">
    import type { Snippet } from 'svelte'

    /** A message about what just happened, such as "A new link is on its way." */
    let { children }: { children: Snippet } = $props()
</script>

<p role="status" class="rounded-md bg-green-50 px-3 py-2 text-sm text-green-800 dark:bg-green-950 dark:text-green-300">
    {@render children()}
</p>
