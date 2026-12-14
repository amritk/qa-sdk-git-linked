// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource workersAiFinetune', () => {
  smokeCase(
    'workersAiFinetune.list:single',
    { operation: 'list', path: '/accounts/{account_id}/ai/finetunes' },
    'list',
    async () => {
      const workersAIFinetune = await client.workersAIFinetune.list('023e105f4ecef8ad9ca31a8372d0c353');
    },
  );
  smokeCase(
    'workersAiFinetune.create:required',
    { operation: 'create', path: '/accounts/{account_id}/ai/finetunes' },
    'create: only required params',
    async () => {
      const workersAIFinetune = await client.workersAIFinetune.create('023e105f4ecef8ad9ca31a8372d0c353', {
        model: '',
        name: '',
        public: false,
      });
    },
  );
  smokeCase(
    'workersAiFinetune.create:all',
    { operation: 'create', path: '/accounts/{account_id}/ai/finetunes' },
    'create: required and optional params',
    async () => {
      const workersAIFinetune = await client.workersAIFinetune.create('023e105f4ecef8ad9ca31a8372d0c353', {
        description: '',
        model: '',
        name: '',
        public: false,
      });
    },
  );
  smokeCase(
    'workersAiFinetune.listPublic:required',
    { operation: 'listPublic', path: '/accounts/{account_id}/ai/finetunes/public' },
    'listPublic: only required params',
    async () => {
      const workersAIFinetune = await client.workersAIFinetune.listPublic(
        '023e105f4ecef8ad9ca31a8372d0c353',
        {
          limit: 20,
          offset: 0,
        },
      );
    },
  );
  smokeCase(
    'workersAiFinetune.listPublic:all',
    { operation: 'listPublic', path: '/accounts/{account_id}/ai/finetunes/public' },
    'listPublic: required and optional params',
    async () => {
      const workersAIFinetune = await client.workersAIFinetune.listPublic(
        '023e105f4ecef8ad9ca31a8372d0c353',
        {
          limit: 20,
          offset: 0,
          orderBy: 'orderBy',
        },
      );
    },
  );
  smokeCase(
    'workersAiFinetune.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/ai/finetunes/{finetune_id}' },
    'delete',
    async () => {
      const workersAIFinetune = await client.workersAIFinetune.delete(
        'bc451aef-f723-4b26-a6b2-901afd2e7a8a',
        {
          account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        },
      );
    },
  );
  smokeCase(
    'workersAiFinetune.uploadAsset:single',
    { operation: 'uploadAsset', path: '/accounts/{account_id}/ai/finetunes/{finetune_id}/finetune-assets' },
    'uploadAsset',
    async () => {
      const workersAIFinetune = await client.workersAIFinetune.uploadAsset(
        'bc451aef-f723-4b26-a6b2-901afd2e7a8a',
        {
          account_id: '023e105f4ecef8ad9ca31a8372d0c353',
          file: new File(['file'], 'file'),
          file_name: '',
        },
      );
    },
  );
});
