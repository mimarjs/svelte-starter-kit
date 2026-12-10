<script lang="ts">
    import { Form } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { create } from 'app/http/handlers/auth/password'
    import Button from 'app/resources/js/components/Button.svelte'
    import Status from 'app/resources/js/components/Status.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import TextLink from 'app/resources/js/components/TextLink.svelte'
    import AuthLayout from 'app/resources/js/layouts/AuthLayout.svelte'

    let { flash }: PageProps<typeof create> = $props()
</script>

<AuthLayout title="Forgot your password?" description="Enter your email address and we will send you a link to choose a new one.">
    {#snippet footer()}
        Remembered it? <TextLink href={routes.auth.login.create()}>Sign in</TextLink>
    {/snippet}
    {#if flash.status !== null}
        <div class="mb-5">
            <Status>{flash.status}</Status>
        </div>
    {/if}
    <Form action={routes.auth.password.store()} class="grid gap-5">
        {#snippet children({ errors, processing })}
            <TextField label="Email address" name="email" type="email" autocomplete="email" required autofocus error={errors.email} />
            <Button disabled={processing}>Email me a link</Button>
        {/snippet}
    </Form>
</AuthLayout>
