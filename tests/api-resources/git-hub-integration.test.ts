// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource gitHubIntegration', () => {
  smokeCase(
    'gitHubIntegration.listWorkerConfigAutofill:required',
    {
      operation: 'listWorkerConfigAutofill',
      path: '/accounts/{account_id}/builds/repos/{provider_type}/{provider_account_id}/{repo_id}/config_autofill',
    },
    'listWorkerConfigAutofill: only required params',
    async () => {
      const gitHubIntegration = await client.gitHubIntegration.listWorkerConfigAutofill('repoId', {
        provider_type: {},
        provider_account_id: {},
        account_id: 'accountId',
        branch: {},
      });
    },
  );
  smokeCase(
    'gitHubIntegration.listWorkerConfigAutofill:all',
    {
      operation: 'listWorkerConfigAutofill',
      path: '/accounts/{account_id}/builds/repos/{provider_type}/{provider_account_id}/{repo_id}/config_autofill',
    },
    'listWorkerConfigAutofill: required and optional params',
    async () => {
      const gitHubIntegration = await client.gitHubIntegration.listWorkerConfigAutofill('repoId', {
        provider_type: {},
        provider_account_id: {},
        account_id: 'accountId',
        branch: {},
        root_directory: {},
      });
    },
  );
});
