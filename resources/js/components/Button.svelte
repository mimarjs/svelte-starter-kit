<script lang="ts">
    import type { HTMLButtonAttributes } from 'svelte/elements'

    const variants = {
        primary: 'bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200',
        secondary:
            'border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800',
        danger: 'bg-red-600 text-white hover:bg-red-500',
    }

    interface Props extends HTMLButtonAttributes {
        variant?: keyof typeof variants
    }

    /** A button; a submit button unless `type` says otherwise. */
    let { variant = 'primary', type = 'submit', class: className = '', children, ...props }: Props = $props()
</script>

<button
    {type}
    class="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 {variants[
        variant
    ]} {className}"
    {...props}
>
    {@render children?.()}
</button>
