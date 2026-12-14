// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource notificationDestinationsWithPagerDuty', () => {
  smokeCase(
    'notificationDestinationsWithPagerDuty.deleteServices:single',
    { operation: 'deleteServices', path: '/accounts/{account_id}/alerting/v3/destinations/pagerduty' },
    'deleteServices',
    async () => {
      const response = await client.notificationDestinationsWithPagerDuty.deleteServices('accountId');
    },
  );
  smokeCase(
    'notificationDestinationsWithPagerDuty.listServices:single',
    { operation: 'listServices', path: '/accounts/{account_id}/alerting/v3/destinations/pagerduty' },
    'listServices',
    async () => {
      const response = await client.notificationDestinationsWithPagerDuty.listServices('accountId');
    },
  );
  smokeCase(
    'notificationDestinationsWithPagerDuty.connect:single',
    { operation: 'connect', path: '/accounts/{account_id}/alerting/v3/destinations/pagerduty/connect' },
    'connect',
    async () => {
      const response = await client.notificationDestinationsWithPagerDuty.connect('accountId');
    },
  );
  smokeCase(
    'notificationDestinationsWithPagerDuty.connectToken:single',
    {
      operation: 'connectToken',
      path: '/accounts/{account_id}/alerting/v3/destinations/pagerduty/connect/{token_id}',
    },
    'connectToken',
    async () => {
      const response = await client.notificationDestinationsWithPagerDuty.connectToken('tokenId', {
        account_id: {},
      });
    },
  );
});
