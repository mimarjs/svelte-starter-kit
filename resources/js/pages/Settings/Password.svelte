<script lang="ts">
    import { Form } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { edit } from 'app/http/handlers/settings/password'
    import Button from 'app/resources/js/components/Button.svelte'
    import Section from 'app/resources/js/components/Section.svelte'
    import Status from 'app/resources/js/components/Status.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import SettingsLayout from 'app/resources/js/layouts/SettingsLayout.svelte'

    let { flash }: PageProps<typeof edit> = $props()
</script>

<SettingsLayout title="Password">
    <Section title="Password" description="A long password you use nowhere else keeps the account safe.">
        <Form action={routes.settings.password.update()} options={{ preserveScroll: true }} resetOnSuccess resetOnError class="grid gap-5">
            {#snippet children({ errors, processing })}
                <TextField
                    label="Current password"
                    name="currentPassword"
                    type="password"
                    autocomplete="current-password"
                    required
                    error={errors.currentPassword}
                />
                <TextField label="New password" name="password" type="password" autocomplete="new-password" required error={errors.password} />
                <TextField
                    label="Confirm new password"
                    name="passwordConfirmation"
                    type="password"
                    autocomplete="new-password"
                    required
                    error={errors.passwordConfirmation}
                />
                {#if flash.status !== null}
                    <Status>{flash.status}</Status>
                {/if}
                <div>
                    <Button disabled={processing}>Save</Button>
                </div>
            {/snippet}
        </Form>
    </Section>
</SettingsLayout>
