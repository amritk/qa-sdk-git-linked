// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource analyticsEngine', () => {
  smokeCase(
    'analyticsEngine.sqlQueryGet:required',
    { operation: 'sqlQueryGet', path: '/accounts/{account_id}/analytics_engine/sql' },
    'sqlQueryGet: only required params',
    async () => {
      await client.analyticsEngine.sqlQueryGet('accountId', {
        query:
          "SELECT blob1, count() FROM my_dataset WHERE timestamp > NOW() - INTERVAL '1' DAY GROUP BY blob1 ORDER BY count() DESC LIMIT 10",
      });
    },
  );
  smokeCase(
    'analyticsEngine.sqlQueryGet:all',
    { operation: 'sqlQueryGet', path: '/accounts/{account_id}/analytics_engine/sql' },
    'sqlQueryGet: required and optional params',
    async () => {
      await client.analyticsEngine.sqlQueryGet('accountId', {
        '': '_',
        query:
          "SELECT blob1, count() FROM my_dataset WHERE timestamp > NOW() - INTERVAL '1' DAY GROUP BY blob1 ORDER BY count() DESC LIMIT 10",
      });
    },
  );
  smokeCase(
    'analyticsEngine.sqlQueryPost:required',
    { operation: 'sqlQueryPost', path: '/accounts/{account_id}/analytics_engine/sql' },
    'sqlQueryPost: only required params',
    async () => {
      await client.analyticsEngine.sqlQueryPost('accountId', {
        body: 'body',
      });
    },
  );
  smokeCase(
    'analyticsEngine.sqlQueryPost:all',
    { operation: 'sqlQueryPost', path: '/accounts/{account_id}/analytics_engine/sql' },
    'sqlQueryPost: required and optional params',
    async () => {
      await client.analyticsEngine.sqlQueryPost('accountId', {
        '': '_',
        body: 'body',
      });
    },
  );
});
