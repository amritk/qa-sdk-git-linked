// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource cloudflareTunnelConfiguration', () => {
  smokeCase(
    'cloudflareTunnelConfiguration.list:single',
    { operation: 'list', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}/configurations' },
    'list',
    async () => {
      const response = await client.cloudflareTunnelConfiguration.list('tunnelId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnelConfiguration.put:required',
    { operation: 'put', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}/configurations' },
    'put: only required params',
    async () => {
      const response = await client.cloudflareTunnelConfiguration.put('tunnelId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnelConfiguration.put:all',
    { operation: 'put', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}/configurations' },
    'put: required and optional params',
    async () => {
      const response = await client.cloudflareTunnelConfiguration.put('tunnelId', {
        account_id: {},
        config: {},
      });
    },
  );
});
