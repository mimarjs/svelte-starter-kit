<script lang="ts">
    import { Form } from '@inertiajs/svelte'
    import { routes } from 'app/generated/routes'
    import Button from 'app/resources/js/components/Button.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import AuthLayout from 'app/resources/js/layouts/AuthLayout.svelte'

    let recovery = $state(false)
</script>

<AuthLayout
    title="Two-factor authentication"
    description={recovery
        ? 'Enter one of the recovery codes you saved when you turned two-factor authentication on.'
        : 'Enter the code from your authenticator app.'}
>
    <Form action={routes.auth.twoFactorChallenge.store()} resetOnError class="grid gap-5">
        {#snippet children({ errors, processing })}
            {#if recovery}
                <TextField label="Recovery code" name="recoveryCode" autocomplete="off" required autofocus error={errors.recoveryCode} />
            {:else}
                <TextField
                    label="Code"
                    name="code"
                    inputmode="numeric"
                    autocomplete="one-time-code"
                    required
                    autofocus
                    error={errors.code}
                />
            {/if}
            <Button disabled={processing}>Sign in</Button>
            <button type="button" class="text-sm text-zinc-600 underline underline-offset-4 dark:text-zinc-400" onclick={() => (recovery = !recovery)}>
                {recovery ? 'Use a code from the app instead' : 'Use a recovery code instead'}
            </button>
        {/snippet}
    </Form>
</AuthLayout>
