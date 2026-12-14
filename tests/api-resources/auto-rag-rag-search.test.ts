// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource autoRagRagSearch', () => {
  smokeCase(
    'autoRagRagSearch.autoragConfigAi:required',
    { operation: 'autoragConfigAi', path: '/accounts/{account_id}/autorag/rags/{id}/ai-search' },
    'autoragConfigAi: only required params',
    async () => {
      const autoRagRagSearch = await client.autoRagRagSearch.autoragConfigAI('my-rag', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        max_num_results: 10,
        query: '',
        ranking_options: {},
        rewrite_query: false,
        stream: false,
      });
    },
  );
  smokeCase(
    'autoRagRagSearch.autoragConfigAi:all',
    { operation: 'autoragConfigAi', path: '/accounts/{account_id}/autorag/rags/{id}/ai-search' },
    'autoragConfigAi: required and optional params',
    async () => {
      const autoRagRagSearch = await client.autoRagRagSearch.autoragConfigAI('my-rag', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        filters: {
          key: '',
          type: 'eq',
          value: '',
        },
        max_num_results: 10,
        model: '@cf/meta/llama-3.3-70b-instruct-fp8-fast',
        query: '',
        ranking_options: {},
        reranking: {
          enabled: false,
          model: '@cf/baai/bge-reranker-base',
        },
        rewrite_query: false,
        stream: false,
        system_prompt: '',
      });
    },
  );
  smokeCase(
    'autoRagRagSearch.search:required',
    { operation: 'search', path: '/accounts/{account_id}/autorag/rags/{id}/search' },
    'search: only required params',
    async () => {
      const autoRagRagSearch = await client.autoRagRagSearch.search('my-rag', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        max_num_results: 10,
        query: '',
        ranking_options: {},
        rewrite_query: false,
      });
    },
  );
  smokeCase(
    'autoRagRagSearch.search:all',
    { operation: 'search', path: '/accounts/{account_id}/autorag/rags/{id}/search' },
    'search: required and optional params',
    async () => {
      const autoRagRagSearch = await client.autoRagRagSearch.search('my-rag', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        filters: {
          key: '',
          type: 'eq',
          value: '',
        },
        max_num_results: 10,
        query: '',
        ranking_options: {},
        reranking: {
          enabled: false,
          model: '@cf/baai/bge-reranker-base',
        },
        rewrite_query: false,
      });
    },
  );
});
