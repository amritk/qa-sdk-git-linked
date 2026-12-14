// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource indicators', () => {
  smokeCase(
    'indicators.create:required',
    {
      operation: 'create',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicatorTypes/create',
    },
    'create: only required params',
    async () => {
      const indicator = await client.indicators.create('datasetId', {
        account_id: 'accountId',
        indicatorType: 'x',
      });
    },
  );
  smokeCase(
    'indicators.create:all',
    {
      operation: 'create',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicatorTypes/create',
    },
    'create: required and optional params',
    async () => {
      const indicator = await client.indicators.create('datasetId', {
        account_id: 'accountId',
        description: '',
        indicatorType: 'x',
      });
    },
  );
});
