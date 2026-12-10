<script lang="ts">
    import { Form, Link } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { show } from 'app/http/handlers/auth/verification'
    import Button from 'app/resources/js/components/Button.svelte'
    import Status from 'app/resources/js/components/Status.svelte'
    import AuthLayout from 'app/resources/js/layouts/AuthLayout.svelte'

    let { email, flash }: PageProps<typeof show> = $props()
</script>

<AuthLayout title="Verify your email address" description="Open the link we sent you to verify your address.">
    <div class="grid gap-5 text-center">
        <p class="text-sm text-zinc-600 dark:text-zinc-400">
            We sent it to <strong class="text-zinc-900 dark:text-white">{email}</strong>. No mail? We can send another.
        </p>
        {#if flash.status !== null}
            <Status>{flash.status}</Status>
        {/if}
        <Form action={routes.auth.verification.store()}>
            {#snippet children({ processing })}
                <Button disabled={processing} class="w-full">Send the link again</Button>
            {/snippet}
        </Form>
        <Link href={routes.auth.login.destroy()} as="button" class="text-sm underline underline-offset-4">Sign out</Link>
    </div>
</AuthLayout>
