<script lang="ts">
    import { Form } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { edit } from 'app/http/handlers/auth/password'
    import Button from 'app/resources/js/components/Button.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import AuthLayout from 'app/resources/js/layouts/AuthLayout.svelte'

    let { token, email }: PageProps<typeof edit> = $props()
</script>

<AuthLayout title="Choose a new password" description="Enter a new password for your account.">
    <Form action={routes.auth.password.update()} resetOnSuccess={['password', 'passwordConfirmation']} class="grid gap-5">
        {#snippet children({ errors, processing })}
            <input type="hidden" name="token" value={token} />
            <TextField
                label="Email address"
                name="email"
                type="email"
                autocomplete="email"
                defaultValue={email}
                required
                readonly={email !== ''}
                error={errors.email}
            />
            <TextField
                label="New password"
                name="password"
                type="password"
                autocomplete="new-password"
                required
                autofocus
                error={errors.password}
            />
            <TextField
                label="Confirm new password"
                name="passwordConfirmation"
                type="password"
                autocomplete="new-password"
                required
                error={errors.passwordConfirmation}
            />
            <Button disabled={processing}>Save the new password</Button>
        {/snippet}
    </Form>
</AuthLayout>
