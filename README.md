# Next.js 16 Template

## Requirements

- [fnm](https://github.com/Schniz/fnm)
- [docker (optional)](https://docker.com)

## Usage

Before the application can be started, you need to install the necessary tools.

```sh
fnm use  # set node version
npm i -g corepack  # Node 25+ no longer bundles corepack
corepack enable && corepack prepare  # set package manager
pnpm i  # install dependencies
```

Get env variables from the example file:

```sh
mv .env.example .env
```

You can start a local postgres instance using docker compose:

```sh
docker compose up -d postgres
```

You can generate and run migrations like this:

```sh
pnpm db:generate
pnpm db:migrate
```

You can now start the application:

```sh
pnpm dev
```

## Code checks and format:

Checks:

```sh
pnpm checks
```

Code format:

```sh
pnpm format
```
