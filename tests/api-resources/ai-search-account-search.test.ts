// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiSearchAccountSearch', () => {
  smokeCase(
    'aiSearchAccountSearch.namespaceMultiInstanceChatCompletion:required',
    {
      operation: 'namespaceMultiInstanceChatCompletion',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/chat/completions',
    },
    'namespaceMultiInstanceChatCompletion: only required params',
    async () => {
      const aiSearchAccountSearch = await client.aiSearchAccountSearch.namespaceMultiInstanceChatCompletion(
        'name',
        {
          account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
          ai_search_options: {
            instance_ids: ['my-ai-search'],
          },
          messages: [
            {
              content: '',
              role: 'system',
            },
          ],
        },
      );
    },
  );
  smokeCase(
    'aiSearchAccountSearch.namespaceMultiInstanceChatCompletion:all',
    {
      operation: 'namespaceMultiInstanceChatCompletion',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/chat/completions',
    },
    'namespaceMultiInstanceChatCompletion: required and optional params',
    async () => {
      const aiSearchAccountSearch = await client.aiSearchAccountSearch.namespaceMultiInstanceChatCompletion(
        'name',
        {
          account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
          ai_search_options: {
            cache: {},
            custom_metadata: { test: true, user_id: 'user-123' },
            instance_ids: ['my-ai-search'],
            query_rewrite: {},
            reranking: {
              match_threshold: 0.4,
            },
            retrieval: {
              context_expansion: 0,
              match_threshold: 0.4,
              max_num_results: 10,
              return_on_failure: true,
            },
          },
          messages: [
            {
              content: '',
              role: 'system',
            },
          ],
          model: '',
          stream: false,
        },
      );
    },
  );
  smokeCase(
    'aiSearchAccountSearch.search:required',
    { operation: 'search', path: '/accounts/{account_id}/ai-search/namespaces/{name}/search' },
    'search: only required params',
    async () => {
      const aiSearchAccountSearch = await client.aiSearchAccountSearch.search('name', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        ai_search_options: {
          instance_ids: ['my-ai-search'],
        },
      });
    },
  );
  smokeCase(
    'aiSearchAccountSearch.search:all',
    { operation: 'search', path: '/accounts/{account_id}/ai-search/namespaces/{name}/search' },
    'search: required and optional params',
    async () => {
      const aiSearchAccountSearch = await client.aiSearchAccountSearch.search('name', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        ai_search_options: {
          cache: {},
          custom_metadata: { test: true, user_id: 'user-123' },
          instance_ids: ['my-ai-search'],
          query_rewrite: {},
          reranking: {
            match_threshold: 0.4,
          },
          retrieval: {
            context_expansion: 0,
            match_threshold: 0.4,
            max_num_results: 10,
            return_on_failure: true,
          },
        },
        messages: [
          {
            content: '',
            role: 'system',
          },
        ],
        query: 'x',
      });
    },
  );
});
