// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiSearchInstancesItems', () => {
  smokeCase(
    'aiSearchInstancesItems.namespaceList:required',
    {
      operation: 'namespaceList',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items',
    },
    'namespaceList: only required params',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceList('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        page: 1,
        per_page: 20,
        sort_by: 'status',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceList:all',
    {
      operation: 'namespaceList',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items',
    },
    'namespaceList: required and optional params',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceList('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        page: 1,
        per_page: 20,
        search: 'search',
        sort_by: 'status',
        status: 'queued',
        source: 'source',
        metadata_filter: 'metadataFilter',
        item_id: 'itemId',
        key: 'key',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceUpload:required',
    {
      operation: 'namespaceUpload',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items',
    },
    'namespaceUpload: only required params',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceUpload('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        file: new File(['file'], 'file'),
        wait_for_completion: false,
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceUpload:all',
    {
      operation: 'namespaceUpload',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items',
    },
    'namespaceUpload: required and optional params',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceUpload('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        file: new File(['file'], 'file'),
        metadata: '',
        wait_for_completion: false,
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceCreateOrUpdate:single',
    {
      operation: 'namespaceCreateOrUpdate',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items',
    },
    'namespaceCreateOrUpdate',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceCreateOrUpdate(
        'my-ai-search',
        {
          account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
          name: 'name',
          key: '',
          next_action: 'INDEX',
          wait_for_completion: false,
        },
      );
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceDelete:single',
    {
      operation: 'namespaceDelete',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items/{item_id}',
    },
    'namespaceDelete',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceDelete('itemId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceGet:single',
    {
      operation: 'namespaceGet',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items/{item_id}',
    },
    'namespaceGet',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceGet('itemId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceSync:single',
    {
      operation: 'namespaceSync',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items/{item_id}',
    },
    'namespaceSync',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceSync('itemId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        next_action: 'INDEX',
        wait_for_completion: false,
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceListChunks:single',
    {
      operation: 'namespaceListChunks',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items/{item_id}/chunks',
    },
    'namespaceListChunks',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceListChunks('itemId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        limit: 20,
        offset: 0,
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceGetContent:single',
    {
      operation: 'namespaceGetContent',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items/{item_id}/download',
    },
    'namespaceGetContent',
    async () => {
      const response = await client.aiSearchInstancesItems.namespaceGetContent('itemId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceLogs:required',
    {
      operation: 'namespaceLogs',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items/{item_id}/logs',
    },
    'namespaceLogs: only required params',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceLogs('itemId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        limit: 50,
      });
    },
  );
  smokeCase(
    'aiSearchInstancesItems.namespaceLogs:all',
    {
      operation: 'namespaceLogs',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/items/{item_id}/logs',
    },
    'namespaceLogs: required and optional params',
    async () => {
      const aiSearchInstancesItem = await client.aiSearchInstancesItems.namespaceLogs('itemId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        limit: 50,
        cursor: 'cursor',
      });
    },
  );
});
