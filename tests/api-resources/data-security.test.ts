// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource dataSecurity', () => {
  smokeCase(
    'dataSecurity.contentFindingsTopN:single',
    {
      operation: 'contentFindingsTopN',
      path: '/accounts/{account_id}/analytics/query/data-security/content-findings/top-n',
    },
    'contentFindingsTopN',
    async () => {
      const response = await client.dataSecurity.contentFindingsTopN('accountId', {
        filters: [],
        from: '2024-11-01T00:00:00Z',
        n: 10,
        to: '2024-11-08T00:00:00Z',
      });
    },
  );
  smokeCase(
    'dataSecurity.findingsSummary:single',
    {
      operation: 'findingsSummary',
      path: '/accounts/{account_id}/analytics/query/data-security/findings/summary',
    },
    'findingsSummary',
    async () => {
      const response = await client.dataSecurity.findingsSummary('accountId', {
        filters: [],
        from: '2024-11-01T00:00:00Z',
        to: '2024-11-08T00:00:00Z',
      });
    },
  );
  smokeCase(
    'dataSecurity.findingsTimeseries:single',
    {
      operation: 'findingsTimeseries',
      path: '/accounts/{account_id}/analytics/query/data-security/findings/timeseries',
    },
    'findingsTimeseries',
    async () => {
      const response = await client.dataSecurity.findingsTimeseries('accountId', {
        filters: [],
        from: '2024-11-01T00:00:00Z',
        to: '2024-11-08T00:00:00Z',
      });
    },
  );
});
