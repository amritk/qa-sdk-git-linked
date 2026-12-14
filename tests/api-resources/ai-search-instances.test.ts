// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiSearchInstances', () => {
  smokeCase(
    'aiSearchInstances.list:required',
    { operation: 'list', path: '/accounts/{account_id}/ai-search/instances' },
    'list: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.list('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        page: 1,
        per_page: 20,
        order_by: 'created_at',
        order_by_direction: 'desc',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.list:all',
    { operation: 'list', path: '/accounts/{account_id}/ai-search/instances' },
    'list: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.list('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        page: 1,
        per_page: 20,
        search: 'search',
        namespace: 'namespace',
        order_by: 'created_at',
        order_by_direction: 'desc',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.create:required',
    { operation: 'create', path: '/accounts/{account_id}/ai-search/instances' },
    'create: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.create('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        cache: true,
        cache_threshold: 'close_enough',
        cache_ttl: 172800,
        chunk: true,
        chunk_overlap: 10,
        fusion_method: 'rrf',
        hybrid_search_enabled: false,
        id: 'my-ai-search',
        index_method: { keyword: false, vector: true },
        max_num_results: 10,
        reranking: false,
        rewrite_query: false,
        score_threshold: 0.4,
        sync_interval: 21600,
      });
    },
  );
  smokeCase(
    'aiSearchInstances.create:all',
    { operation: 'create', path: '/accounts/{account_id}/ai-search/instances' },
    'create: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.create('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        ai_gateway_id: '',
        ai_search_model: '',
        cache: true,
        cache_threshold: 'close_enough',
        cache_ttl: 172800,
        chunk: true,
        chunk_overlap: 10,
        chunk_size: 64,
        custom_metadata: [
          {
            data_type: 'text',
            field_name: 'x',
          },
        ],
        embedding_model: '',
        fusion_method: 'rrf',
        hybrid_search_enabled: false,
        id: 'my-ai-search',
        index_method: { keyword: false, vector: true },
        indexing_options: {
          keyword_tokenizer: 'porter',
          use_ocr: false,
        },
        max_num_results: 10,
        metadata: {},
        public_endpoint_params: {
          default_domain_enabled: true,
          enabled: false,
        },
        reranking: false,
        reranking_model: '',
        retrieval_options: {},
        rewrite_model: '',
        rewrite_query: false,
        score_threshold: 0.4,
        source: '',
        source_params: {
          r2_jurisdiction: 'default',
          web_crawler: { parse_type: 'sitemap' },
        },
        sync_interval: 21600,
        token_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        type: 'r2',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/ai-search/instances/{id}' },
    'delete',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.delete('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.fetch:single',
    { operation: 'fetch', path: '/accounts/{account_id}/ai-search/instances/{id}' },
    'fetch',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.fetch('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.update:required',
    { operation: 'update', path: '/accounts/{account_id}/ai-search/instances/{id}' },
    'update: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.update('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        cache: true,
        cache_threshold: 'close_enough',
        cache_ttl: 172800,
        chunk: true,
        chunk_overlap: 10,
        fusion_method: 'rrf',
        index_method: { keyword: false, vector: true },
        max_num_results: 10,
        paused: false,
        reranking: false,
        rewrite_query: false,
        score_threshold: 0.4,
        summarization: false,
        sync_interval: 21600,
      });
    },
  );
  smokeCase(
    'aiSearchInstances.update:all',
    { operation: 'update', path: '/accounts/{account_id}/ai-search/instances/{id}' },
    'update: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.update('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        ai_gateway_id: '',
        ai_search_model: '',
        cache: true,
        cache_threshold: 'close_enough',
        cache_ttl: 172800,
        chunk: true,
        chunk_overlap: 10,
        chunk_size: 64,
        custom_metadata: [
          {
            data_type: 'text',
            field_name: 'x',
          },
        ],
        embedding_model: '',
        fusion_method: 'rrf',
        index_method: { keyword: false, vector: true },
        indexing_options: {
          keyword_tokenizer: 'porter',
          use_ocr: false,
        },
        max_num_results: 10,
        metadata: {
          created_from_aisearch_wizard: false,
          worker_domain: '',
        },
        paused: false,
        public_endpoint_params: {
          authorized_hosts: [''],
          chat_completions_endpoint: {
            disabled: false,
          },
          custom_domains: ['search.example.com'],
          default_domain_enabled: true,
          enabled: false,
          mcp: {
            description: "Finds exactly what you're looking for",
            disabled: false,
          },
          rate_limit: {},
          search_endpoint: {
            disabled: false,
          },
        },
        reranking: false,
        reranking_model: '',
        retrieval_options: {
          boost_by: [{ direction: 'desc', field: 'timestamp' }],
          keyword_match_mode: 'and',
        },
        rewrite_model: '',
        rewrite_query: false,
        score_threshold: 0.4,
        source: '',
        source_params: {
          exclude_items: ['/admin/**', '/private/**', '**\\temp\\**'],
          include_items: ['/blog/**', '/docs/**/*.html', '**\\blog\\**.html'],
          prefix: '',
          r2_jurisdiction: 'default',
          web_crawler: { parse_type: 'sitemap' },
        },
        summarization: false,
        summarization_model: '',
        sync_interval: 21600,
        system_prompt_ai_search: '',
        system_prompt_index_summarization: '',
        system_prompt_rewrite_query: '',
        token_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.chatCompletion:required',
    { operation: 'chatCompletion', path: '/accounts/{account_id}/ai-search/instances/{id}/chat/completions' },
    'chatCompletion: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.chatCompletion('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        messages: [
          {
            content: '',
            role: 'system',
          },
        ],
      });
    },
  );
  smokeCase(
    'aiSearchInstances.chatCompletion:all',
    { operation: 'chatCompletion', path: '/accounts/{account_id}/ai-search/instances/{id}/chat/completions' },
    'chatCompletion: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.chatCompletion('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        ai_search_options: {
          cache: {},
          custom_metadata: { test: true, user_id: 'user-123' },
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
      });
    },
  );
  smokeCase(
    'aiSearchInstances.search:required',
    { operation: 'search', path: '/accounts/{account_id}/ai-search/instances/{id}/search' },
    'search: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.search('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.search:all',
    { operation: 'search', path: '/accounts/{account_id}/ai-search/instances/{id}/search' },
    'search: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.search('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        ai_search_options: {
          cache: {},
          custom_metadata: { test: true, user_id: 'user-123' },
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
  smokeCase(
    'aiSearchInstances.stats:single',
    { operation: 'stats', path: '/accounts/{account_id}/ai-search/instances/{id}/stats' },
    'stats',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.stats('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceList:required',
    { operation: 'namespaceList', path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances' },
    'namespaceList: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceList('name', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        page: 1,
        per_page: 20,
        order_by: 'created_at',
        order_by_direction: 'desc',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceList:all',
    { operation: 'namespaceList', path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances' },
    'namespaceList: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceList('name', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        page: 1,
        per_page: 20,
        search: 'search',
        namespace: 'namespace',
        order_by: 'created_at',
        order_by_direction: 'desc',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceCreate:required',
    { operation: 'namespaceCreate', path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances' },
    'namespaceCreate: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceCreate('name', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        cache: true,
        cache_threshold: 'close_enough',
        cache_ttl: 172800,
        chunk: true,
        chunk_overlap: 10,
        fusion_method: 'rrf',
        hybrid_search_enabled: false,
        id: 'my-ai-search',
        index_method: { keyword: false, vector: true },
        max_num_results: 10,
        reranking: false,
        rewrite_query: false,
        score_threshold: 0.4,
        sync_interval: 21600,
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceCreate:all',
    { operation: 'namespaceCreate', path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances' },
    'namespaceCreate: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceCreate('name', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        ai_gateway_id: '',
        ai_search_model: '',
        cache: true,
        cache_threshold: 'close_enough',
        cache_ttl: 172800,
        chunk: true,
        chunk_overlap: 10,
        chunk_size: 64,
        custom_metadata: [
          {
            data_type: 'text',
            field_name: 'x',
          },
        ],
        embedding_model: '',
        fusion_method: 'rrf',
        hybrid_search_enabled: false,
        id: 'my-ai-search',
        index_method: { keyword: false, vector: true },
        indexing_options: {
          keyword_tokenizer: 'porter',
          use_ocr: false,
        },
        max_num_results: 10,
        metadata: {
          created_from_aisearch_wizard: false,
          worker_domain: '',
        },
        public_endpoint_params: {
          authorized_hosts: [''],
          chat_completions_endpoint: {
            disabled: false,
          },
          custom_domains: ['search.example.com'],
          default_domain_enabled: true,
          enabled: false,
          mcp: {
            description: "Finds exactly what you're looking for",
            disabled: false,
          },
          rate_limit: {},
          search_endpoint: {
            disabled: false,
          },
        },
        reranking: false,
        reranking_model: '',
        retrieval_options: {
          boost_by: [{ direction: 'desc', field: 'timestamp' }],
          keyword_match_mode: 'and',
        },
        rewrite_model: '',
        rewrite_query: false,
        score_threshold: 0.4,
        source: '',
        source_params: {
          exclude_items: ['/admin/**', '/private/**', '**\\temp\\**'],
          include_items: ['/blog/**', '/docs/**/*.html', '**\\blog\\**.html'],
          prefix: '',
          r2_jurisdiction: 'default',
          web_crawler: { parse_type: 'sitemap' },
        },
        sync_interval: 21600,
        token_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        type: 'r2',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceDelete:single',
    {
      operation: 'namespaceDelete',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}',
    },
    'namespaceDelete',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceDelete('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceFetch:single',
    {
      operation: 'namespaceFetch',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}',
    },
    'namespaceFetch',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceFetch('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceUpdate:required',
    {
      operation: 'namespaceUpdate',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}',
    },
    'namespaceUpdate: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceUpdate('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        cache: true,
        cache_threshold: 'close_enough',
        cache_ttl: 172800,
        chunk: true,
        chunk_overlap: 10,
        fusion_method: 'rrf',
        index_method: { keyword: false, vector: true },
        max_num_results: 10,
        paused: false,
        reranking: false,
        rewrite_query: false,
        score_threshold: 0.4,
        summarization: false,
        sync_interval: 21600,
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceUpdate:all',
    {
      operation: 'namespaceUpdate',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}',
    },
    'namespaceUpdate: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceUpdate('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        ai_gateway_id: '',
        ai_search_model: '',
        cache: true,
        cache_threshold: 'close_enough',
        cache_ttl: 172800,
        chunk: true,
        chunk_overlap: 10,
        chunk_size: 64,
        custom_metadata: [
          {
            data_type: 'text',
            field_name: 'x',
          },
        ],
        embedding_model: '',
        fusion_method: 'rrf',
        index_method: { keyword: false, vector: true },
        indexing_options: {
          keyword_tokenizer: 'porter',
          use_ocr: false,
        },
        max_num_results: 10,
        metadata: {
          created_from_aisearch_wizard: false,
          worker_domain: '',
        },
        paused: false,
        public_endpoint_params: {
          authorized_hosts: [''],
          chat_completions_endpoint: {
            disabled: false,
          },
          custom_domains: ['search.example.com'],
          default_domain_enabled: true,
          enabled: false,
          mcp: {
            description: "Finds exactly what you're looking for",
            disabled: false,
          },
          rate_limit: {},
          search_endpoint: {
            disabled: false,
          },
        },
        reranking: false,
        reranking_model: '',
        retrieval_options: {
          boost_by: [{ direction: 'desc', field: 'timestamp' }],
          keyword_match_mode: 'and',
        },
        rewrite_model: '',
        rewrite_query: false,
        score_threshold: 0.4,
        source: '',
        source_params: {
          exclude_items: ['/admin/**', '/private/**', '**\\temp\\**'],
          include_items: ['/blog/**', '/docs/**/*.html', '**\\blog\\**.html'],
          prefix: '',
          r2_jurisdiction: 'default',
          web_crawler: { parse_type: 'sitemap' },
        },
        summarization: false,
        summarization_model: '',
        sync_interval: 21600,
        system_prompt_ai_search: '',
        system_prompt_index_summarization: '',
        system_prompt_rewrite_query: '',
        token_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceChatCompletion:required',
    {
      operation: 'namespaceChatCompletion',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/chat/completions',
    },
    'namespaceChatCompletion: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceChatCompletion('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        messages: [
          {
            content: '',
            role: 'system',
          },
        ],
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespaceChatCompletion:all',
    {
      operation: 'namespaceChatCompletion',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/chat/completions',
    },
    'namespaceChatCompletion: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceChatCompletion('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        ai_search_options: {
          cache: {},
          custom_metadata: { test: true, user_id: 'user-123' },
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
      });
    },
  );
  smokeCase(
    'aiSearchInstances.namespacePurgeCache:single',
    {
      operation: 'namespacePurgeCache',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/purge_cache',
    },
    'namespacePurgeCache',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespacePurgeCache('my-ai-search', {
        account_id: 'accountId',
        name: 'name',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.search2:required',
    {
      operation: 'search2',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/search',
    },
    'search2: only required params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.search2('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
      });
    },
  );
  smokeCase(
    'aiSearchInstances.search2:all',
    {
      operation: 'search2',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/search',
    },
    'search2: required and optional params',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.search2('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        ai_search_options: {
          cache: {},
          custom_metadata: { test: true, user_id: 'user-123' },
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
  smokeCase(
    'aiSearchInstances.namespaceStats:single',
    {
      operation: 'namespaceStats',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/stats',
    },
    'namespaceStats',
    async () => {
      const aiSearchInstance = await client.aiSearchInstances.namespaceStats('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
      });
    },
  );
});
