// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource account', () => {
  smokeCase(
    'account.aigConfigGetLoggingState:single',
    { operation: 'aigConfigGetLoggingState', path: '/accounts/{account_id}/ai-gateway/logging-state' },
    'aigConfigGetLoggingState',
    async () => {
      const account = await client.account.aigConfigGetLoggingState('accountId');
    },
  );
  smokeCase(
    'account.aigConfigPatchLoggingState:single',
    { operation: 'aigConfigPatchLoggingState', path: '/accounts/{account_id}/ai-gateway/logging-state' },
    'aigConfigPatchLoggingState',
    async () => {
      const account = await client.account.aigConfigPatchLoggingState('accountId');
    },
  );
  smokeCase(
    'account.listLimits:single',
    { operation: 'listLimits', path: '/accounts/{account_id}/builds/account/limits' },
    'listLimits',
    async () => {
      const account = await client.account.listLimits('accountId');
    },
  );
});
