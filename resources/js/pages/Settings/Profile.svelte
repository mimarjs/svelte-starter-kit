<script lang="ts">
    import { Form, Link } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { edit } from 'app/http/handlers/settings/profile'
    import Button from 'app/resources/js/components/Button.svelte'
    import Section from 'app/resources/js/components/Section.svelte'
    import Status from 'app/resources/js/components/Status.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import SettingsLayout from 'app/resources/js/layouts/SettingsLayout.svelte'

    let { auth, flash }: PageProps<typeof edit> = $props()
    const user = $derived(auth.user!)
</script>

<SettingsLayout title="Profile">
    <Section title="Profile" description="Your name, and the email address you sign in with.">
        <Form action={routes.settings.profile.update()} options={{ preserveScroll: true }} class="grid gap-5">
            {#snippet children({ errors, processing })}
                <TextField label="Name" name="name" autocomplete="name" defaultValue={user.name} required error={errors.name} />
                <TextField
                    label="Email address"
                    name="email"
                    type="email"
                    autocomplete="email"
                    defaultValue={user.email}
                    required
                    error={errors.email}
                />
                {#if user.emailVerifiedAt === null}
                    <p class="text-sm text-zinc-600 dark:text-zinc-400">
                        Your email address is not verified yet.
                        <Link href={routes.auth.verification.store()} as="button" class="underline underline-offset-4">Send the link again</Link>
                    </p>
                {/if}
                {#if flash.status !== null}
                    <Status>{flash.status}</Status>
                {/if}
                <div>
                    <Button disabled={processing}>Save</Button>
                </div>
            {/snippet}
        </Form>
    </Section>

    <Section title="Delete your account" description="Everything in it is deleted, and it cannot be undone.">
        <Form
            action={routes.settings.profile.destroy()}
            options={{ preserveScroll: true }}
            resetOnError
            onBefore={() => window.confirm('Delete your account? This cannot be undone.')}
            class="grid gap-5"
        >
            {#snippet children({ errors, processing })}
                <!-- @social-login -->
                {#if auth.hasPassword}
                    <TextField label="Password" name="password" type="password" autocomplete="current-password" required error={errors.password} />
                {/if}
                <!-- @else -->
                <!--
                <TextField label="Password" name="password" type="password" autocomplete="current-password" required error={errors.password} />
                -->
                <!-- @end -->
                <div>
                    <Button variant="danger" disabled={processing}>Delete the account</Button>
                </div>
            {/snippet}
        </Form>
    </Section>
</SettingsLayout>
