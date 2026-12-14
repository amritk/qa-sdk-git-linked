// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource events', () => {
  smokeCase(
    'events.listGraph:required',
    { operation: 'listGraph', path: '/accounts/{account_id}/cloudforce-one/events/graph' },
    'listGraph: only required params',
    async () => {
      const event = await client.events.listGraph('accountId');
    },
  );
  smokeCase(
    'events.listGraph:all',
    { operation: 'listGraph', path: '/accounts/{account_id}/cloudforce-one/events/graph' },
    'listGraph: required and optional params',
    async () => {
      const event = await client.events.listGraph('accountId', {
        seeds: ['seed'],
        direction: 'direction',
        hydration: 'hydration',
        limit: 1,
        max_nodes: 1,
        relationshipTypes: ['relationshipType'],
        datasetIds: ['datasetId'],
        cursor: 'cursor',
        expand: ['expand'],
      });
    },
  );
});
