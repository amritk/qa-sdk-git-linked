// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessScimUpdateLogs', () => {
  smokeCase(
    'accessScimUpdateLogs.list:required',
    { operation: 'list', path: '/accounts/{account_id}/access/logs/scim/updates' },
    'list: only required params',
    async () => {
      const response = await client.accessScimUpdateLogs.list('accountId', {
        idp_id: {},
        per_page: 20,
      });
    },
  );
  smokeCase(
    'accessScimUpdateLogs.list:all',
    { operation: 'list', path: '/accounts/{account_id}/access/logs/scim/updates' },
    'list: required and optional params',
    async () => {
      const response = await client.accessScimUpdateLogs.list('accountId', {
        limit: {},
        direction: {},
        since: {},
        until: {},
        idp_id: {},
        status: {},
        resource_type: {},
        request_method: {},
        resource_user_email: {},
        resource_group_name: {},
        cf_resource_id: {},
        idp_resource_id: {},
        per_page: 20,
      });
    },
  );
});
