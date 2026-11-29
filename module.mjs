import { appRoot } from '@prisma/composer';
import { rawPostgres } from '@prisma/composer-prisma-cloud';
import api from './service.mjs';

// The app root: the entry the Composer commands load. Its name decides which
// project on Prisma Cloud the app deploys to.
export default appRoot('free-fs', ({ provision }) => {
  const db = provision(rawPostgres({ name: 'db' }));
  provision(api, { deps: { db: db } });
});
