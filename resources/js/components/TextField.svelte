<script lang="ts">
    import type { Snippet } from 'svelte'
    import type { HTMLInputAttributes } from 'svelte/elements'

    interface Props extends HTMLInputAttributes {
        label: string
        name: string
        /** The field's validation message. */
        error?: string | undefined
        /** Shown beside the label, such as a "Forgot your password?" link. */
        aside?: Snippet
    }

    /** A labelled input with its validation message. */
    let { label, error, aside, class: className = '', ...input }: Props = $props()
    const id = $props.id()
</script>

<div class="grid gap-1.5 {className}">
    <div class="flex items-center justify-between">
        <label for={id} class="text-sm font-medium">{label}</label>
        {@render aside?.()}
    </div>
    <input
        {id}
        aria-invalid={error !== undefined}
        aria-describedby={error === undefined ? undefined : `${id}-error`}
        class="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-xs outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200 aria-invalid:border-red-500 dark:border-zinc-700 dark:bg-zinc-900 dark:focus:ring-zinc-800"
        {...input}
    />
    {#if error !== undefined}
        <p id="{id}-error" class="text-sm text-red-600 dark:text-red-400">{error}</p>
    {/if}
</div>
