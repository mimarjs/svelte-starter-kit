<script lang="ts">
    import { Form, router } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { show } from 'app/http/handlers/settings/teams'
    import Button from 'app/resources/js/components/Button.svelte'
    import Section from 'app/resources/js/components/Section.svelte'
    import Status from 'app/resources/js/components/Status.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import SettingsLayout from 'app/resources/js/layouts/SettingsLayout.svelte'

    let { team, role, members, invitations, can, auth, flash }: PageProps<typeof show> = $props()

    const roleNames = { owner: 'Owner', admin: 'Admin', member: 'Member' }
    const select = 'rounded-md border border-zinc-300 bg-white px-2 py-1.5 text-sm disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900'
    const keep = { preserveScroll: true }

    const changeRole = (member: number, event: Event & { currentTarget: HTMLSelectElement }) =>
        router.patch(routes.settings.teamMembers.update.url({ team: team.id, user: member }), { role: event.currentTarget.value }, keep)
    const leave = (member: number) => {
        if (window.confirm(`Leave ${team.name}?`)) router.delete(routes.settings.teamMembers.destroy.url({ team: team.id, user: member }))
    }
    const remove = (member: number) => router.delete(routes.settings.teamMembers.destroy.url({ team: team.id, user: member }), keep)
    const cancel = (invitation: number) => router.delete(routes.settings.teamInvitations.destroy.url({ team: team.id, invitation }), keep)
</script>

<SettingsLayout title={team.name}>
    {#if flash.status !== null}
        <Status>{flash.status}</Status>
    {/if}

    <Section title="Team name" description={team.personal ? 'Your personal team, made when you signed up.' : 'The name everyone on the team sees.'}>
        <Form action={routes.settings.teams.update({ team: team.id })} options={keep} class="grid gap-5">
            {#snippet children({ errors, processing })}
                <TextField label="Name" name="name" defaultValue={team.name} required disabled={!can.update} error={errors.name} />
                {#if can.update}
                    <div>
                        <Button disabled={processing}>Save</Button>
                    </div>
                {/if}
            {/snippet}
        </Form>
    </Section>

    <Section title="Members" description="An admin can rename the team, invite people and manage its members.">
        <ul class="divide-y divide-zinc-200 dark:divide-zinc-800">
            {#each members as member (member.id)}
                <li class="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div>
                        <p class="font-medium">{member.name}</p>
                        <p class="text-sm text-zinc-600 dark:text-zinc-400">{member.email}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        {#if can.update && member.role !== 'owner'}
                            <select aria-label="{member.name}’s role" value={member.role} class={select} onchange={(event) => changeRole(member.id, event)}>
                                <option value="admin">Admin</option>
                                <option value="member">Member</option>
                            </select>
                        {:else}
                            <span class="text-sm text-zinc-600 dark:text-zinc-400">{roleNames[member.role]}</span>
                        {/if}
                        {#if member.id === auth.user?.id}
                            {#if role !== 'owner'}
                                <Button type="button" variant="secondary" onclick={() => leave(member.id)}>Leave</Button>
                            {/if}
                        {:else if can.update && member.role !== 'owner'}
                            <Button type="button" variant="secondary" onclick={() => remove(member.id)}>Remove</Button>
                        {/if}
                    </div>
                </li>
            {/each}
        </ul>
    </Section>

    {#if can.update}
        <Section title="Invite someone" description="They get an email with a link that adds them to the team.">
            <div class="grid gap-5">
                <Form action={routes.settings.teamInvitations.store({ team: team.id })} options={keep} resetOnSuccess class="grid gap-5">
                    {#snippet children({ errors, processing })}
                        <TextField label="Email address" name="email" type="email" required error={errors.email} />
                        <div class="grid gap-1.5">
                            <label for="role" class="text-sm font-medium">Role</label>
                            <select id="role" name="role" class={select}>
                                <option value="member" selected>Member</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        <div>
                            <Button disabled={processing}>Invite</Button>
                        </div>
                    {/snippet}
                </Form>
                {#if invitations.length > 0}
                    <div>
                        <h3 class="text-sm font-medium">Waiting to accept</h3>
                        <ul class="mt-2 divide-y divide-zinc-200 dark:divide-zinc-800">
                            {#each invitations as invitation (invitation.id)}
                                <li class="flex items-center justify-between gap-3 py-2 text-sm">
                                    <span>{invitation.email} · {roleNames[invitation.role]}</span>
                                    <Button type="button" variant="secondary" onclick={() => cancel(invitation.id)}>Cancel</Button>
                                </li>
                            {/each}
                        </ul>
                    </div>
                {/if}
            </div>
        </Section>
    {/if}

    {#if can.delete}
        <Section title="Delete the team" description="Its members leave it, and it cannot be undone.">
            <Form action={routes.settings.teams.destroy({ team: team.id })} onBefore={() => window.confirm(`Delete ${team.name}? This cannot be undone.`)}>
                {#snippet children({ processing })}
                    <Button variant="danger" disabled={processing}>Delete the team</Button>
                {/snippet}
            </Form>
        </Section>
    {/if}
</SettingsLayout>
