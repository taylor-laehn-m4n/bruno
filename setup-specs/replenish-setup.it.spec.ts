import { describe, it } from 'vitest';

import { createPlateTaskFixture } from './fixtures/plate-task-fixture';
import { setUpApiTest, tearDownApiTest } from './synapse-api-test-helper';

/**
 * Runs only the setup of mhe-replenish.it.spec.ts and leaves the data in place, so the request can be posted by hand
 * from the "MHE Replenish" Bruno request.
 *
 * To use:
 * 1. Copy this file into synapse-wms/synapse-services/apps/synapse-api/src/.
 * 2. From synapse-services, with teardown switched off:
 *      $env:VITE_INTEGRATION_TEST_TEAR_DOWN = 'false'
 *      pnpm nx test:integration synapse-api --testFile=src/replenish-setup.it.spec.ts
 * 3. Copy the IDs from the "[setup-only]" line into the Bruno request body.
 * 4. Delete the copy from apps/synapse-api/src so it is not committed.
 *
 * Nothing is removed afterwards: the facility, users, customer, item, location, wave, task, subtask and plate stay in
 * the test database.
 */
describe('setup only > POST /api/mhe/replenish', () => {
  it('creates the replenish fixture without posting', async () => {
    const context = await setUpApiTest();

    try {
      const fixture = await createPlateTaskFixture(context, 'RP');
      const { customerId, facilityId, itemId, locationId, noPermissionUserId, userId } = context;

      console.log(
        `[setup-only] ${JSON.stringify({ fixture, customerId, facilityId, itemId, locationId, noPermissionUserId, userId, dbTearDown: context.testConfig.dbTearDown })}`
      );
    } finally {
      await tearDownApiTest(context);
    }
  });
});
