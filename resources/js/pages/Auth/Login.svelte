<script lang="ts">
    import { Form } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { create } from 'app/http/handlers/auth/login'
    import Button from 'app/resources/js/components/Button.svelte'
    import SocialLogin from 'app/resources/js/components/SocialLogin.svelte' // @social-login
    import Status from 'app/resources/js/components/Status.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import TextLink from 'app/resources/js/components/TextLink.svelte'
    import AuthLayout from 'app/resources/js/layouts/AuthLayout.svelte'

    let { flash }: PageProps<typeof create> = $props()
</script>

<AuthLayout title="Sign in to your account" description="Enter your email address and password below to sign in.">
    {#snippet footer()}
        No account yet? <TextLink href={routes.auth.register.create()}>Create one</TextLink>
    {/snippet}
    {#if flash.status !== null}
        <div class="mb-5">
            <Status>{flash.status}</Status>
        </div>
    {/if}
    <!-- @social-login -->
    <SocialLogin />
    <!-- @end -->
    <Form action={routes.auth.login.store()} resetOnError={['password']} class="grid gap-5">
        {#snippet children({ errors, processing })}
            <TextField label="Email address" name="email" type="email" autocomplete="email" required autofocus error={errors.email} />
            <TextField label="Password" name="password" type="password" autocomplete="current-password" required error={errors.password}>
                {#snippet aside()}
                    <TextLink href={routes.auth.password.create()} class="text-sm">Forgot your password?</TextLink>
                {/snippet}
            </TextField>
            <label class="flex items-center gap-2 text-sm">
                <input type="checkbox" name="remember" class="size-4 rounded border-zinc-300" />
                Remember me
            </label>
            <Button disabled={processing}>Sign in</Button>
        {/snippet}
    </Form>
</AuthLayout>
