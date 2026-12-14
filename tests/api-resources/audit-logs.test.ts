// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource auditLogs', () => {
  smokeCase(
    'auditLogs.listAccount:required',
    { operation: 'listAccount', path: '/accounts/{account_id}/audit_logs' },
    'listAccount: only required params',
    async () => {
      const response = await client.auditLogs.listAccount('accountId', {
        direction: 'desc',
        per_page: 100,
        page: 1,
        hide_user_logs: false,
      });
    },
  );
  smokeCase(
    'auditLogs.listAccount:all',
    { operation: 'listAccount', path: '/accounts/{account_id}/audit_logs' },
    'listAccount: required and optional params',
    async () => {
      const response = await client.auditLogs.listAccount('accountId', {
        id: 'f174be97-19b1-40d6-954d-70cd5fbd52db',
        export: true,
        'action.type': 'add',
        'actor.ip': '17.168.228.63',
        'actor.email': 'alice@example.com',
        since: '2019-04-30',
        before: '2019-04-30',
        'zone.name': 'example.com',
        direction: 'desc',
        per_page: 100,
        page: 1,
        hide_user_logs: false,
      });
    },
  );
});
