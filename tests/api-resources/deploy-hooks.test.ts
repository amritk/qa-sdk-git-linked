// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource deployHooks', () => {
  smokeCase(
    'deployHooks.list:single',
    { operation: 'list', path: '/accounts/{account_id}/builds/workers/{script_name}/deploy_hooks' },
    'list',
    async () => {
      const deployHook = await client.deployHooks.list('scriptName', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'deployHooks.create:single',
    { operation: 'create', path: '/accounts/{account_id}/builds/workers/{script_name}/deploy_hooks' },
    'create',
    async () => {
      const deployHook = await client.deployHooks.create('scriptName', {
        account_id: 'accountId',
        body: {},
      });
    },
  );
  smokeCase(
    'deployHooks.delete:single',
    {
      operation: 'delete',
      path: '/accounts/{account_id}/builds/workers/{script_name}/deploy_hooks/{deploy_hook_uuid}',
    },
    'delete',
    async () => {
      const deployHook = await client.deployHooks.delete('deployHookUuid', {
        account_id: 'accountId',
        script_name: 'scriptName',
      });
    },
  );
  smokeCase(
    'deployHooks.retrieve:single',
    {
      operation: 'retrieve',
      path: '/accounts/{account_id}/builds/workers/{script_name}/deploy_hooks/{deploy_hook_uuid}',
    },
    'retrieve',
    async () => {
      const deployHook = await client.deployHooks.retrieve('deployHookUuid', {
        account_id: 'accountId',
        script_name: 'scriptName',
      });
    },
  );
  smokeCase(
    'deployHooks.update:single',
    {
      operation: 'update',
      path: '/accounts/{account_id}/builds/workers/{script_name}/deploy_hooks/{deploy_hook_uuid}',
    },
    'update',
    async () => {
      const deployHook = await client.deployHooks.update('deployHookUuid', {
        account_id: 'accountId',
        script_name: 'scriptName',
        body: {},
      });
    },
  );
});
