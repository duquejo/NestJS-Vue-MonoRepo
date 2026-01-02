## Steps

1. Create an empty `package.json` file `npm init -y`
2. Create the main monorepo directory `apps` and initialize every project. In our case `api` which will be the Nest JS instance and `client` a handy Vite Vue JS application. Is not mandatory install the dependencies as well. The boilerplate structure is the required structure so far.
3. Install turbo `npm i turbo` in the root `package.json`.
4. Update the `package.json` file with the `workspaces` clause, adding our newest `apps/*` root directory.
5. Turbo demands specifing the `packageManager` key, so, depending of your node package manager add it though this key.
6. Create the `turbo.json` file and follow this steps to prepare the [monorepo environment](https://turborepo.com/docs/getting-started/add-to-existing-repository).

### Useful commands

Root run development (It will execute every workspaced file in dev mode):
```bash
npx turbo dev
```

Root run build mode (production):
```bash
npx turbo dev
```

Root dependencies install. Ex:
```bash
npx i @nestjs/typeorm
```

Specific workspace dependency install. Ex:
```bash
npm i @nestjs/serve-static --workspace api
```