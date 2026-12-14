// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource attacker', () => {
  smokeCase(
    'attacker.listList:required',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/attackers' },
    'listList: only required params',
    async () => {
      const attacker = await client.attacker.listList('accountId');
    },
  );
  smokeCase(
    'attacker.listList:all',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/attackers' },
    'listList: required and optional params',
    async () => {
      const attacker = await client.attacker.listList('accountId', {
        datasetIds: ['datasetId'],
      });
    },
  );
});
