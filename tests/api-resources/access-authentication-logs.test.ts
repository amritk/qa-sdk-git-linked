// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessAuthenticationLogs', () => {
  smokeCase(
    'accessAuthenticationLogs.list:required',
    { operation: 'list', path: '/accounts/{account_id}/access/logs/access_requests' },
    'list: only required params',
    async () => {
      const response = await client.accessAuthenticationLogs.list('accountId', {
        limit: 25,
        direction: 'desc',
        per_page: 25,
        email_exact: false,
        allowedOp: 'eq',
        country_codeOp: 'eq',
        app_typeOp: 'eq',
        app_uidOp: 'eq',
        ray_idOp: 'eq',
        emailOp: 'eq',
        idpOp: 'eq',
        non_identityOp: 'eq',
        user_idOp: 'eq',
      });
    },
  );
  smokeCase(
    'accessAuthenticationLogs.list:all',
    { operation: 'list', path: '/accounts/{account_id}/access/logs/access_requests' },
    'list: required and optional params',
    async () => {
      const response = await client.accessAuthenticationLogs.list('accountId', {
        limit: 25,
        direction: 'desc',
        since: '2020-07-01T05:20:00Z',
        until: '2020-10-01T05:20:00Z',
        per_page: 25,
        email: {},
        email_exact: false,
        user_id: {},
        allowedOp: 'eq',
        country_codeOp: 'eq',
        app_typeOp: 'eq',
        app_uidOp: 'eq',
        ray_idOp: 'eq',
        emailOp: 'eq',
        idpOp: 'eq',
        non_identityOp: 'eq',
        user_idOp: 'eq',
        fields: 'fields',
      });
    },
  );
});
