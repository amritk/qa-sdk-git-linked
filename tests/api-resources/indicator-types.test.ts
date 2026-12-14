// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource indicatorTypes', () => {
  smokeCase(
    'indicatorTypes.listList:required',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/indicator-types' },
    'listList: only required params',
    async () => {
      const indicatorType = await client.indicatorTypes.listList('accountId');
    },
  );
  smokeCase(
    'indicatorTypes.listList:all',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/indicator-types' },
    'listList: required and optional params',
    async () => {
      const indicatorType = await client.indicatorTypes.listList('accountId', {
        datasetIds: ['datasetId'],
      });
    },
  );
  smokeCase(
    'indicatorTypes.listLegacyList:single',
    { operation: 'listLegacyList', path: '/accounts/{account_id}/cloudforce-one/events/indicatorTypes' },
    'listLegacyList',
    async () => {
      const indicatorType = await client.indicatorTypes.listLegacyList('accountId');
    },
  );
});
