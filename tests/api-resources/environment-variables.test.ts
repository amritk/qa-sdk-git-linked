// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource environmentVariables', () => {
  smokeCase(
    'environmentVariables.list:single',
    {
      operation: 'list',
      path: '/accounts/{account_id}/builds/triggers/{trigger_uuid}/environment_variables',
    },
    'list',
    async () => {
      const environmentVariable = await client.environmentVariables.list('triggerUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'environmentVariables.upsert:single',
    {
      operation: 'upsert',
      path: '/accounts/{account_id}/builds/triggers/{trigger_uuid}/environment_variables',
    },
    'upsert',
    async () => {
      const environmentVariable = await client.environmentVariables.upsert('triggerUuid', {
        account_id: 'accountId',
        body: {},
      });
    },
  );
  smokeCase(
    'environmentVariables.delete:single',
    {
      operation: 'delete',
      path: '/accounts/{account_id}/builds/triggers/{trigger_uuid}/environment_variables/{environment_variable_key}',
    },
    'delete',
    async () => {
      await client.environmentVariables.delete('environmentVariableKey', {
        account_id: 'accountId',
        trigger_uuid: 'triggerUuid',
      });
    },
  );
});
