// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource finetuneAsset', () => {
  smokeCase(
    'finetuneAsset.workersAiDownload:single',
    {
      operation: 'workersAiDownload',
      path: '/accounts/{account_id}/ai/finetunes/{finetune_id}/finetune-assets/{file_name}',
    },
    'workersAiDownload',
    async () => {
      const finetuneAsset = await client.finetuneAsset.workersAIDownload('adapter_model.safetensors', {
        account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        finetune_id: 'bc451aef-f723-4b26-a6b2-901afd2e7a8a',
      });
    },
  );
});
