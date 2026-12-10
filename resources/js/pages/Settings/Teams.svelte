<script lang="ts">
    import { Form, Link } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { index } from 'app/http/handlers/settings/teams'
    import Button from 'app/resources/js/components/Button.svelte'
    import Section from 'app/resources/js/components/Section.svelte'
    import Status from 'app/resources/js/components/Status.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import SettingsLayout from 'app/resources/js/layouts/SettingsLayout.svelte'

    let { teams, flash }: PageProps<typeof index> = $props()

    const roleNames = { owner: 'Owner', admin: 'Admin', member: 'Member' }
</script>

<SettingsLayout title="Teams">
    <Section title="Your teams" description="The teams you are on. Switch between them in the menu at the top.">
        <div class="grid gap-5">
            {#if flash.status !== null}
                <Status>{flash.status}</Status>
            {/if}
            <ul class="divide-y divide-zinc-200 dark:divide-zinc-800">
                {#each teams!.all as team (team.id)}
                    <li class="flex items-center justify-between gap-4 py-3">
                        <Link href={routes.settings.teams.show({ team: team.id })} class="font-medium underline-offset-4 hover:underline">
                            {team.name}
                        </Link>
                        <span class="text-sm text-zinc-600 dark:text-zinc-400">{team.personal ? 'Personal · ' : ''}{roleNames[team.role]}</span>
                    </li>
                {/each}
            </ul>
        </div>
    </Section>

    <Section title="Make a team" description="You will be its owner, and can invite people to it.">
        <Form action={routes.settings.teams.store()} resetOnSuccess class="grid gap-5">
            {#snippet children({ errors, processing })}
                <TextField label="Name" name="name" required error={errors.name} />
                <div>
                    <Button disabled={processing}>Make the team</Button>
                </div>
            {/snippet}
        </Form>
    </Section>
</SettingsLayout>
