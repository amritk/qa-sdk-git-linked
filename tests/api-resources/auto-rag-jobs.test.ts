// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource autoRagJobs', () => {
  smokeCase(
    'autoRagJobs.autoragConfigList:single',
    { operation: 'autoragConfigList', path: '/accounts/{account_id}/autorag/rags/{id}/jobs' },
    'autoragConfigList',
    async () => {
      const autoRagJob = await client.autoRagJobs.autoragConfigList('my-rag', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'autoRagJobs.autoragConfigGet:single',
    { operation: 'autoragConfigGet', path: '/accounts/{account_id}/autorag/rags/{id}/jobs/{job_id}' },
    'autoragConfigGet',
    async () => {
      const autoRagJob = await client.autoRagJobs.autoragConfigGet('jobId', {
        id: 'my-rag',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'autoRagJobs.autoragConfigListLogs:single',
    {
      operation: 'autoragConfigListLogs',
      path: '/accounts/{account_id}/autorag/rags/{id}/jobs/{job_id}/logs',
    },
    'autoragConfigListLogs',
    async () => {
      const autoRagJob = await client.autoRagJobs.autoragConfigListLogs('jobId', {
        id: 'my-rag',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        page: 1,
        per_page: 20,
      });
    },
  );
});
