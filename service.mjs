import node from '@prisma/composer/node';
import { compute, rawPostgres } from '@prisma/composer-prisma-cloud';

// The running unit of the app. Its dependencies (the Postgres database) and
// its port and inputs all arrive through this declaration on Compute.
export default compute({
  name: 'api',
  deps: { db: rawPostgres() },
  build: node({
    module: import.meta.url,
    entry: './server.mjs',
    dependencies: 'external',
  }),
});
