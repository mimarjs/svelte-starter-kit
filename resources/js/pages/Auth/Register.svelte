<script lang="ts">
    import { Form } from '@inertiajs/svelte'
    import { routes } from 'app/generated/routes'
    import Button from 'app/resources/js/components/Button.svelte'
    import SocialLogin from 'app/resources/js/components/SocialLogin.svelte' // @social-login
    import TextField from 'app/resources/js/components/TextField.svelte'
    import TextLink from 'app/resources/js/components/TextLink.svelte'
    import AuthLayout from 'app/resources/js/layouts/AuthLayout.svelte'
</script>

<AuthLayout title="Create an account" description="Enter your details below to create your account.">
    {#snippet footer()}
        Already have an account? <TextLink href={routes.auth.login.create()}>Sign in</TextLink>
    {/snippet}
    <!-- @social-login -->
    <SocialLogin />
    <!-- @end -->
    <Form action={routes.auth.register.store()} resetOnSuccess={['password', 'passwordConfirmation']} class="grid gap-5">
        {#snippet children({ errors, processing })}
            <TextField label="Name" name="name" autocomplete="name" required autofocus error={errors.name} />
            <TextField label="Email address" name="email" type="email" autocomplete="email" required error={errors.email} />
            <TextField label="Password" name="password" type="password" autocomplete="new-password" required error={errors.password} />
            <TextField
                label="Confirm password"
                name="passwordConfirmation"
                type="password"
                autocomplete="new-password"
                required
                error={errors.passwordConfirmation}
            />
            <Button disabled={processing}>Create account</Button>
        {/snippet}
    </Form>
</AuthLayout>
