// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource binDb', () => {
  smokeCase(
    'binDb.postPost:single',
    { operation: 'postPost', path: '/accounts/{account_id}/cloudforce-one/binary' },
    'postPost',
    async () => {
      const binDB = await client.binDB.postPost('accountId', {
        file: new File(['file'], 'file'),
      });
    },
  );
  smokeCase(
    'binDb.retrieveGetBinary:single',
    { operation: 'retrieveGetBinary', path: '/accounts/{account_id}/cloudforce-one/binary/{hash}' },
    'retrieveGetBinary',
    async () => {
      await client.binDB.retrieveGetBinary('hash', {
        account_id: 'accountId',
      });
    },
  );
});
