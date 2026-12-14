// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource artAnalytics', () => {
  smokeCase(
    'artAnalytics.querySummary:single',
    { operation: 'querySummary', path: '/accounts/{account_id}/analytics/query/{dataset}/summary' },
    'querySummary',
    async () => {
      const response = await client.artAnalytics.querySummary('access-logins', {
        account_id: 'accountId',
        body: {},
      });
    },
  );
  smokeCase(
    'artAnalytics.queryTimeseries:single',
    { operation: 'queryTimeseries', path: '/accounts/{account_id}/analytics/query/{dataset}/timeseries' },
    'queryTimeseries',
    async () => {
      const response = await client.artAnalytics.queryTimeseries('shadow_it', {
        account_id: 'accountId',
        body: {},
      });
    },
  );
  smokeCase(
    'artAnalytics.queryTopN:single',
    { operation: 'queryTopN', path: '/accounts/{account_id}/analytics/query/{dataset}/top-n' },
    'queryTopN',
    async () => {
      const response = await client.artAnalytics.queryTopN('gateway-http', {
        account_id: 'accountId',
        body: {},
      });
    },
  );
});
