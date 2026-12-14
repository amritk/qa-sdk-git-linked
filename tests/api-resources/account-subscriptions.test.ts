// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accountSubscriptions', () => {
  smokeCase(
    'accountSubscriptions.bulkCreate:required',
    { operation: 'bulkCreate', path: '/accounts/{account_id}/bulk/subscriptions' },
    'bulkCreate: only required params',
    async () => {
      const response = await client.accountSubscriptions.bulkCreate('accountId', {});
    },
  );
  smokeCase(
    'accountSubscriptions.bulkCreate:all',
    { operation: 'bulkCreate', path: '/accounts/{account_id}/bulk/subscriptions' },
    'bulkCreate: required and optional params',
    async () => {
      const response = await client.accountSubscriptions.bulkCreate('accountId', {
        idemp_key: 'idempKey',
        coupon_code: '',
        payment_hold_id: 0,
        subscriptions: [{}],
        user_is_on_session: false,
      });
    },
  );
});
