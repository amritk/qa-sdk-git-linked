// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource notificationAlertTypes', () => {
  smokeCase(
    'notificationAlertTypes.list:single',
    { operation: 'list', path: '/accounts/{account_id}/alerting/v3/available_alerts' },
    'list',
    async () => {
      const response = await client.notificationAlertTypes.list('accountId');
    },
  );
});
