// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource workers', () => {
  smokeCase(
    'workers.createBuild:single',
    { operation: 'createBuild', path: '/accounts/{account_id}/builds/workers' },
    'createBuild',
    async () => {
      const worker = await client.workers.createBuild('accountId', {
        git_repository: {
          branch: 'main',
          provider_account_id: 'cloudflare',
          provider_account_name: 'Cloudflare',
          provider_type: 'github',
          repo_id: 'workers-sdk',
          repo_name: 'workers-sdk',
        },
        production_settings: {
          build_caching_enabled: true,
          build_command: 'npm run build',
          build_token_uuid: '4b1e4d0f-6f2a-4c9d-9a3b-7c5e2f8a1d64',
          deploy_command: 'npx wrangler deploy',
          environment_variables: {},
          path_excludes: ['*.md'],
          path_includes: ['*'],
          root_directory: '/',
        },
        script_tag: 'my-worker',
      });
    },
  );
  smokeCase(
    'workers.listBuildsByScript:single',
    {
      operation: 'listBuildsByScript',
      path: '/accounts/{account_id}/builds/workers/{external_script_id}/builds',
    },
    'listBuildsByScript',
    async () => {
      const worker = await client.workers.listBuildsByScript('externalScriptId', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'workers.listTriggersByScript:single',
    {
      operation: 'listTriggersByScript',
      path: '/accounts/{account_id}/builds/workers/{external_script_id}/triggers',
    },
    'listTriggersByScript',
    async () => {
      const worker = await client.workers.listTriggersByScript('externalScriptId', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'workers.deleteBuild:single',
    { operation: 'deleteBuild', path: '/accounts/{account_id}/builds/workers/{script_tag}' },
    'deleteBuild',
    async () => {
      const worker = await client.workers.deleteBuild('scriptTag', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'workers.retrieveBuild:single',
    { operation: 'retrieveBuild', path: '/accounts/{account_id}/builds/workers/{script_tag}' },
    'retrieveBuild',
    async () => {
      const worker = await client.workers.retrieveBuild('scriptTag', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'workers.updateBuild:single',
    { operation: 'updateBuild', path: '/accounts/{account_id}/builds/workers/{script_tag}' },
    'updateBuild',
    async () => {
      const worker = await client.workers.updateBuild('scriptTag', {
        account_id: 'accountId',
        body: {},
      });
    },
  );
});
