<script lang="ts">
    import { Form, router } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { edit } from 'app/http/handlers/settings/two-factor'
    import Button from 'app/resources/js/components/Button.svelte'
    import Section from 'app/resources/js/components/Section.svelte'
    import Status from 'app/resources/js/components/Status.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import SettingsLayout from 'app/resources/js/layouts/SettingsLayout.svelte'

    let { enabled, setup, recoveryCodes, flash }: PageProps<typeof edit> = $props()

    const showCodes = () => router.reload({ only: ['recoveryCodes'] })
    const cancel = () => router.delete(routes.settings.twoFactor.destroy.url(), { preserveScroll: true })
</script>

<SettingsLayout title="Two-factor authentication">
    <Section
        title="Two-factor authentication"
        description="When it is on, signing in asks for a code from an authenticator app on your phone as well as your password."
    >
        <div class="grid gap-5">
            {#if flash.status !== null}
                <Status>{flash.status}</Status>
            {/if}
            {#if enabled}
                <p class="text-sm">Two-factor authentication is on.</p>
                <Form action={routes.settings.twoFactor.destroy()} options={{ preserveScroll: true }}>
                    {#snippet children({ processing })}
                        <Button variant="danger" disabled={processing}>Turn off</Button>
                    {/snippet}
                </Form>
            {:else if setup === null}
                <Form action={routes.settings.twoFactor.store()} options={{ preserveScroll: true }}>
                    {#snippet children({ processing })}
                        <Button disabled={processing}>Turn on</Button>
                    {/snippet}
                </Form>
            {:else}
                <p class="text-sm">
                    Scan the QR code with your authenticator app (1Password, Google Authenticator, Authy…), or type the setup key into it. Then
                    enter the code it shows.
                </p>
                <!-- The SVG is made on the server from the setup URL: it holds no markup from the user. -->
                <div class="size-48 rounded-md bg-white p-2">{@html setup.qrCode}</div>
                <p class="text-sm">
                    Setup key: <code class="font-mono break-all select-all">{setup.key}</code>
                </p>
                <Form
                    action={routes.settings.twoFactor.update()}
                    options={{ preserveScroll: true }}
                    resetOnError
                    onSuccess={showCodes}
                    class="grid gap-5"
                >
                    {#snippet children({ errors, processing })}
                        <TextField label="Code" name="code" inputmode="numeric" autocomplete="one-time-code" required error={errors.code} />
                        <div class="flex gap-3">
                            <Button disabled={processing}>Confirm</Button>
                            <Button type="button" variant="secondary" onclick={cancel}>Cancel</Button>
                        </div>
                    {/snippet}
                </Form>
            {/if}
        </div>
    </Section>

    {#if enabled}
        <Section
            title="Recovery codes"
            description="If you lose your phone, each of these codes signs you in once in place of a code from the app. Keep them somewhere safe."
        >
            <div class="grid gap-5">
                {#if recoveryCodes === undefined}
                    <div>
                        <Button type="button" variant="secondary" onclick={showCodes}>Show recovery codes</Button>
                    </div>
                {:else}
                    <ul class="grid gap-1 rounded-md bg-zinc-100 p-4 font-mono text-sm dark:bg-zinc-800" aria-label="Recovery codes">
                        {#each recoveryCodes as code (code)}
                            <li>{code}</li>
                        {/each}
                    </ul>
                {/if}
                <Form action={routes.settings.twoFactor.regenerate()} options={{ preserveScroll: true }} onSuccess={showCodes}>
                    {#snippet children({ processing })}
                        <Button variant="secondary" disabled={processing}>Make new recovery codes</Button>
                    {/snippet}
                </Form>
            </div>
        </Section>
    {/if}
</SettingsLayout>
