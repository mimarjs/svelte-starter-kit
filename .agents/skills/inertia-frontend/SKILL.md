---

name: inertia-frontend
description: Builds Svelte pages, forms, layouts and components with Inertia, TypeScript and Tailwind CSS 4 in a Mimar application, typed from their handlers. Use when creating or editing files under resources/js/ or resources/css/, rendering pages from handlers, or sharing props.
---

# Inertia frontend (Svelte, TypeScript, Tailwind CSS 4)

The guides: `inertia.md` (rendering, props, typed pages, links, forms, flash data, error pages, server-side rendering, testing) and `vite.md` (`npx mimar docs --path`). For client-side Inertia v3 (`@inertiajs/svelte`: `<Form>`, `useForm`, `<Link>`, `router`), the official docs at https://inertiajs.com/docs/v3 apply. Their server-side examples are Laravel PHP: use `inertia.md` for the server.

## Layout

| Path                                             | Holds                                                                                                                                                   |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `resources/js/app.ts`, `ssr.ts`, `pages.ts`      | The client entry, the server-rendering entry, the page resolver                                                                                         |
| `resources/js/pages/<Resource>/<Page>.svelte`    | Pages: `inertia.render('Posts/Index')` is `pages/Posts/Index.svelte`                                                                                    |
| `resources/js/layouts/`                          | `AppLayout` (signed-in pages, takes `title`), `AuthLayout`, `SettingsLayout`                                                                            |
| `resources/js/components/`                       | `Button` (`variant="danger"`), `TextField` (`label`, `name`, `error`, `defaultValue`), `TextLink`, `Status`, `Section`, `Head` (the page title), `Logo` |
| `resources/css/app.css`                          | Tailwind CSS 4: `@import "tailwindcss"`, theme in `@theme`; there is no `tailwind.config.js`                                                            |
| `app/http/middleware/handle-inertia-requests.ts` | Shared props (`name`, `auth.user`, `flash.status`), the root view, the error page                                                                       |

Reuse the layouts and components before writing new ones. A type used by one page stays in that page. Components use Svelte 5 runes (`$props()`, `$derived`, `$state`) and snippets, with `<script lang="ts">`, named in PascalCase.

## Server to page

- A handler renders with `inertia.render('Posts/Show', { post, canEdit })` from `mimarjs/inertia`. Pass only what the page needs. Hidden columns (`password`) never reach the page.
- The page types its props from the handler: `let { post, canEdit }: PageProps<typeof show> = $props()`, with `PageProps` from `mimarjs/client` and the handler imported with `import type`. Never import server code as a value in `resources/js/` (lint refuses it). Models arrive as their columns, timestamps as ISO strings, a paginator as `{ data, currentPage, links, … }`.
- Shared props are on every page: `auth.user` (`null` for guests), `name`, `flash.status`, and `errors`. Take them from `$props()`, or `usePage<SharedProps>().props` in a layout.
- A message after a form: the handler returns `redirectRoute(show, { post }).with('status', 'Post saved.')` or `back().with('status', …)`. The page shows it with `{#if flash.status !== null}<Status>{flash.status}</Status>{/if}`.
- After POST, PUT, PATCH or DELETE, return a redirect. Validation failures redirect back by themselves, with errors per field.

## Links and forms

- Links come from the generated routes, never from written paths: `import { routes } from 'app/generated/routes'`, then `routes.posts.show({ post: post.id })`, `routes.posts.index()`. The key is the handler file's path in `app/http/handlers`, camelCased, then the export (`settings/profile.ts` gives `routes.settings.profile.edit`). `npm run check` regenerates `.mimar/routes.ts`, and so does `npm run dev`. After adding a route, run `npx mimar types` so new links type-check.
- Use `<Link href={…}>` from `@inertiajs/svelte`, never `<a>`, for pages of this application. A link that changes something: `<Link href={routes.posts.destroy({ post: post.id })} as="button">`.
- Use `<Form action={routes.posts.store()}>` for forms, with a `children` snippet that receives `errors` and `processing`. It sends the right method, CSRF token and fields. Name each field as the server's input names it.
- `<Form>` reads the fields themselves, so they need no `bind:value`. A field's starting value is its `defaultValue`, or a `<textarea>`'s content.
- Inertia's Svelte package has no `<Head>`: the starter's `Head` component sets the title, and the layouts use it.

```svelte
<script lang="ts">
    import { Form } from '@inertiajs/svelte'
    import type { PageProps } from 'mimarjs/client'
    import { routes } from 'app/generated/routes'
    import type { edit } from 'app/http/handlers/posts'
    import Button from 'app/resources/js/components/Button.svelte'
    import TextField from 'app/resources/js/components/TextField.svelte'
    import AppLayout from 'app/resources/js/layouts/AppLayout.svelte'

    let { post }: PageProps<typeof edit> = $props()
</script>

<AppLayout title="Edit {post.title}">
    <Form action={routes.posts.update({ post: post.id })} class="grid gap-5">
        {#snippet children({ errors, processing })}
            <TextField label="Title" name="title" defaultValue={post.title} required error={errors.title} />
            <label class="grid gap-1.5 text-sm font-medium">
                Body
                <textarea name="body" required rows="8" class="rounded-md border border-zinc-300 px-3 py-2">{post.body}</textarea>
                {#if errors.body !== undefined}
                    <span class="text-red-600">{errors.body}</span>
                {/if}
            </label>
            <div>
                <Button disabled={processing}>Save</Button>
            </div>
        {/snippet}
    </Form>
</AppLayout>
```

Fields shared by the Create and Edit pages go in a component (`resources/js/components/PostFields.svelte`) that takes the post, or nothing, and `errors: Partial<Record<'title' | 'body', string>>` from `<Form>`. The starter has no textarea or date component: use `<textarea>` as above, and `<TextField type="date" …>` for a date (it sends `2026-06-01`).

A list from a paginator reads `posts.data`. Its page links are in `posts.links`, each with a `url` (or `null`) and a `label`.

## Svelte and Tailwind

- Imports of the application's files carry their extension (`app/resources/js/components/Button.svelte`). Imports of server files use `import type` and no extension (`app/http/handlers/posts`).
- Tailwind 4 utilities: `bg-blue-500/50` instead of `bg-opacity-*`, `shrink-*` and `grow-*`, `gap-*` between siblings. Match the `dark:` variants the starter uses.
- Server-side rendering must produce the same markup as the browser: take times, random values and locale-dependent text from props, or compute them in `onMount`.
- If a page does not appear or Vite reports a missing manifest, run `npm run build`, or keep `npm run dev` running.

## Checking

`npm run check` type-checks the server with `tsc` and the pages with `svelte-check` (two TypeScript configurations: `tsconfig.json` and `resources/js/tsconfig.json`), and lints, templates included. svelte-check does not run on TypeScript 7 yet, so this application uses TypeScript 6. Svelte compiler options go in `svelte.config.js`, which the Vite plugin and svelte-check both read, not in `vite.config.ts`. `npm run build` builds the client and the server-rendering bundle. Tests check pages with `assertInertia` (see the `testing-mimar-apps` skill).
