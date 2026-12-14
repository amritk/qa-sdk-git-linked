// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource gatewayCa', () => {
  smokeCase(
    'gatewayCa.accessListSsh:single',
    { operation: 'accessListSsh', path: '/accounts/{account_id}/access/gateway_ca' },
    'accessListSsh',
    async () => {
      const response = await client.gatewayCa.accessListSSH('accountId');
    },
  );
  smokeCase(
    'gatewayCa.accessAddAnSsh:single',
    { operation: 'accessAddAnSsh', path: '/accounts/{account_id}/access/gateway_ca' },
    'accessAddAnSsh',
    async () => {
      const response = await client.gatewayCa.accessAddAnSSH('accountId');
    },
  );
  smokeCase(
    'gatewayCa.accessDeleteAnSsh:single',
    { operation: 'accessDeleteAnSsh', path: '/accounts/{account_id}/access/gateway_ca/{certificate_id}' },
    'accessDeleteAnSsh',
    async () => {
      const response = await client.gatewayCa.accessDeleteAnSSH('certificateId', {
        account_id: {},
      });
    },
  );
});
