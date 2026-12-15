# Nuxt Minimal Starter

Ich habe einem Tutorial von vor 1nem Jahr gefolgt, und das war komplett outdated.

Ich sehe props und emits von react, und es gräuselt mir.


Been working on VUE:
14. 22:00-04:00
15. 14:00-?

Things I struggled with:
- useFetch, because it doesnt let me access the body of a request with a non 200 code
Wrote a bunch more on this in my Nuxt notes.txt, but it seems impossible for now
- Also i struggle a lot with cross-element communication. 
Like lets say that the EntryBox tried and failed to delete an entry. 
I would like to just go into a textbox and write the error message down there.
But since emits can only be caught by parents, that means we would have to emit and catch for every parent and child,
until we reach a common ancestor for both elements, and then somehow parse downwards that the element should change text.
This cant be the best way of doing such things.


Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
