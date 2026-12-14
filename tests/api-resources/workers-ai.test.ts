// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource workersAi', () => {
  smokeCase(
    'workersAi.search:single',
    { operation: 'search', path: '/accounts/{account_id}/ai/authors/search' },
    'search',
    async () => {
      const workersAI = await client.workersAI.search('023e105f4ecef8ad9ca31a8372d0c353');
    },
  );
  smokeCase(
    'workersAi.listModelSchema:single',
    { operation: 'listModelSchema', path: '/accounts/{account_id}/ai/models/schema' },
    'listModelSchema',
    async () => {
      const workersAI = await client.workersAI.listModelSchema('023e105f4ecef8ad9ca31a8372d0c353', {
        model: 'model',
      });
    },
  );
  smokeCase(
    'workersAi.search2:required',
    { operation: 'search2', path: '/accounts/{account_id}/ai/models/search' },
    'search2: only required params',
    async () => {
      const workersAI = await client.workersAI.search2('023e105f4ecef8ad9ca31a8372d0c353', {
        per_page: 100,
        page: 1,
        task: '',
        author: '',
        hide_experimental: false,
        search: '',
        include_deprecated: false,
      });
    },
  );
  smokeCase(
    'workersAi.search2:all',
    { operation: 'search2', path: '/accounts/{account_id}/ai/models/search' },
    'search2: required and optional params',
    async () => {
      const workersAI = await client.workersAI.search2('023e105f4ecef8ad9ca31a8372d0c353', {
        per_page: 100,
        page: 1,
        task: '',
        author: '',
        source: 1,
        hide_experimental: false,
        search: '',
        include_deprecated: false,
        format: 'openrouter',
      });
    },
  );
  smokeCase(
    'workersAi.postRunGeneric:required',
    { operation: 'postRunGeneric', path: '/accounts/{account_id}/ai/run' },
    'postRunGeneric: only required params',
    async () => {
      const workersAI = await client.workersAI.postRunGeneric('023e105f4ecef8ad9ca31a8372d0c353', {
        input: { prompt: 'Tell me a joke' },
        model: 'openai/gpt-5.5',
      });
    },
  );
  smokeCase(
    'workersAi.postRunGeneric:all',
    { operation: 'postRunGeneric', path: '/accounts/{account_id}/ai/run' },
    'postRunGeneric: required and optional params',
    async () => {
      const workersAI = await client.workersAI.postRunGeneric('023e105f4ecef8ad9ca31a8372d0c353', {
        input: { prompt: 'Tell me a joke' },
        model: 'openai/gpt-5.5',
        options: {},
      });
    },
  );
  smokeCase(
    'workersAi.postRunModel:required',
    { operation: 'postRunModel', path: '/accounts/{account_id}/ai/run/{model_name}' },
    'postRunModel: only required params',
    async () => {
      const workersAI = await client.workersAI.postRunModel('modelName', {
        account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      });
    },
  );
  smokeCase(
    'workersAi.postRunModel:all',
    { operation: 'postRunModel', path: '/accounts/{account_id}/ai/run/{model_name}' },
    'postRunModel: required and optional params',
    async () => {
      const workersAI = await client.workersAI.postRunModel('modelName', {
        account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        body: {
          text: 'x',
        },
      });
    },
  );
  smokeCase(
    'workersAi.search3:single',
    { operation: 'search3', path: '/accounts/{account_id}/ai/tasks/search' },
    'search3',
    async () => {
      const workersAI = await client.workersAI.search3('023e105f4ecef8ad9ca31a8372d0c353');
    },
  );
  smokeCase(
    'workersAi.postToMarkdown:single',
    { operation: 'postToMarkdown', path: '/accounts/{account_id}/ai/tomarkdown' },
    'postToMarkdown',
    async () => {
      const workersAI = await client.workersAI.postToMarkdown('023e105f4ecef8ad9ca31a8372d0c353', {
        files: [new File(['file'], 'file')],
      });
    },
  );
  smokeCase(
    'workersAi.listToMarkdownSupported:single',
    { operation: 'listToMarkdownSupported', path: '/accounts/{account_id}/ai/tomarkdown/supported' },
    'listToMarkdownSupported',
    async () => {
      const workersAI = await client.workersAI.listToMarkdownSupported('023e105f4ecef8ad9ca31a8372d0c353');
    },
  );
});
