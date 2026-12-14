// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiSearchNamespaces', () => {
  smokeCase(
    'aiSearchNamespaces.list:required',
    { operation: 'list', path: '/accounts/{account_id}/ai-search/namespaces' },
    'list: only required params',
    async () => {
      const aiSearchNamespace = await client.aiSearchNamespaces.list('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiSearchNamespaces.list:all',
    { operation: 'list', path: '/accounts/{account_id}/ai-search/namespaces' },
    'list: required and optional params',
    async () => {
      const aiSearchNamespace = await client.aiSearchNamespaces.list('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        page: 1,
        per_page: 20,
        search: 'prod',
      });
    },
  );
  smokeCase(
    'aiSearchNamespaces.create:required',
    { operation: 'create', path: '/accounts/{account_id}/ai-search/namespaces' },
    'create: only required params',
    async () => {
      const aiSearchNamespace = await client.aiSearchNamespaces.create('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        name: '',
      });
    },
  );
  smokeCase(
    'aiSearchNamespaces.create:all',
    { operation: 'create', path: '/accounts/{account_id}/ai-search/namespaces' },
    'create: required and optional params',
    async () => {
      const aiSearchNamespace = await client.aiSearchNamespaces.create('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        description: 'Production environment',
        name: '',
        public_endpoint_params: {
          default_domain_enabled: true,
          enabled: false,
          instances_allowed: [],
        },
      });
    },
  );
  smokeCase(
    'aiSearchNamespaces.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/ai-search/namespaces/{name}' },
    'delete',
    async () => {
      const aiSearchNamespace = await client.aiSearchNamespaces.delete('production', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchNamespaces.fetch:single',
    { operation: 'fetch', path: '/accounts/{account_id}/ai-search/namespaces/{name}' },
    'fetch',
    async () => {
      const aiSearchNamespace = await client.aiSearchNamespaces.fetch('production', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchNamespaces.update:required',
    { operation: 'update', path: '/accounts/{account_id}/ai-search/namespaces/{name}' },
    'update: only required params',
    async () => {
      const aiSearchNamespace = await client.aiSearchNamespaces.update('production', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchNamespaces.update:all',
    { operation: 'update', path: '/accounts/{account_id}/ai-search/namespaces/{name}' },
    'update: required and optional params',
    async () => {
      const aiSearchNamespace = await client.aiSearchNamespaces.update('production', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        description: 'Production environment',
        public_endpoint_params: {
          authorized_hosts: [''],
          chat_completions_endpoint: {
            disabled: false,
          },
          custom_domains: ['search.example.com'],
          default_domain_enabled: true,
          enabled: false,
          instances_allowed: [],
          mcp: {
            description: "Finds exactly what you're looking for",
            disabled: false,
          },
          rate_limit: {},
          search_endpoint: {
            disabled: false,
          },
        },
      });
    },
  );
  smokeCase(
    'aiSearchNamespaces.moveInstance:single',
    { operation: 'moveInstance', path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}' },
    'moveInstance',
    async () => {
      const aiSearchNamespace = await client.aiSearchNamespaces.moveInstance('my-blog', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'production',
        new_namespace: 'staging',
      });
    },
  );
});
