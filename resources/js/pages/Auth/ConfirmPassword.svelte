<script lang="ts">
    import { Form } from '@inertiajs/svelte'
    import { routes } from 'app/generated/routes'
    import Button from 'app/resources/js/components/Button.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import AuthLayout from 'app/resources/js/layouts/AuthLayout.svelte'
</script>

<AuthLayout title="Confirm your password" description="This part of the application asks for your password again before you go on.">
    <Form action={routes.auth.confirmPassword.store()} resetOnError class="grid gap-5">
        {#snippet children({ errors, processing })}
            <TextField label="Password" name="password" type="password" autocomplete="current-password" required autofocus error={errors.password} />
            <Button disabled={processing}>Confirm</Button>
        {/snippet}
    </Form>
</AuthLayout>
