// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource artifacts', () => {
  smokeCase(
    'artifacts.namespacesList:required',
    { operation: 'namespacesList', path: '/accounts/{account_id}/artifacts/namespaces' },
    'namespacesList: only required params',
    async () => {
      const artifact = await client.artifacts.namespacesList('accountId', {
        limit: 100,
      });
    },
  );
  smokeCase(
    'artifacts.namespacesList:all',
    { operation: 'namespacesList', path: '/accounts/{account_id}/artifacts/namespaces' },
    'namespacesList: required and optional params',
    async () => {
      const artifact = await client.artifacts.namespacesList('accountId', {
        limit: 100,
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'artifacts.namespacesGet:single',
    { operation: 'namespacesGet', path: '/accounts/{account_id}/artifacts/namespaces/{namespace}' },
    'namespacesGet',
    async () => {
      const artifact = await client.artifacts.namespacesGet('namespace', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'artifacts.reposList:required',
    { operation: 'reposList', path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos' },
    'reposList: only required params',
    async () => {
      const artifact = await client.artifacts.reposList('namespace', {
        account_id: 'accountId',
        limit: 50,
        sort: 'created_at',
        direction: 'desc',
      });
    },
  );
  smokeCase(
    'artifacts.reposList:all',
    { operation: 'reposList', path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos' },
    'reposList: required and optional params',
    async () => {
      const artifact = await client.artifacts.reposList('namespace', {
        account_id: 'accountId',
        limit: 50,
        cursor: 'cursor',
        search: 'search',
        sort: 'created_at',
        direction: 'desc',
      });
    },
  );
  smokeCase(
    'artifacts.reposCreate:required',
    { operation: 'reposCreate', path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos' },
    'reposCreate: only required params',
    async () => {
      const artifact = await client.artifacts.reposCreate('namespace', {
        account_id: 'accountId',
        name: '',
      });
    },
  );
  smokeCase(
    'artifacts.reposCreate:all',
    { operation: 'reposCreate', path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos' },
    'reposCreate: required and optional params',
    async () => {
      const artifact = await client.artifacts.reposCreate('namespace', {
        account_id: 'accountId',
        default_branch: 'x',
        description: '',
        name: '',
        read_only: false,
      });
    },
  );
  smokeCase(
    'artifacts.reposDelete:single',
    {
      operation: 'reposDelete',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}',
    },
    'reposDelete',
    async () => {
      const artifact = await client.artifacts.reposDelete('name', {
        account_id: 'accountId',
        namespace: 'namespace',
      });
    },
  );
  smokeCase(
    'artifacts.reposGet:single',
    { operation: 'reposGet', path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}' },
    'reposGet',
    async () => {
      const artifact = await client.artifacts.reposGet('name', {
        account_id: 'accountId',
        namespace: 'namespace',
      });
    },
  );
  smokeCase(
    'artifacts.reposBlobGet:single',
    {
      operation: 'reposBlobGet',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/blob/{hash}',
    },
    'reposBlobGet',
    async () => {
      const response = await client.artifacts.reposBlobGet('hash', {
        account_id: 'accountId',
        namespace: 'namespace',
        name: 'name',
      });
    },
  );
  smokeCase(
    'artifacts.reposCommitGet:single',
    {
      operation: 'reposCommitGet',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/commit/{hash}',
    },
    'reposCommitGet',
    async () => {
      const artifact = await client.artifacts.reposCommitGet('hash', {
        account_id: 'accountId',
        namespace: 'namespace',
        name: 'name',
      });
    },
  );
  smokeCase(
    'artifacts.reposFileGet:single',
    {
      operation: 'reposFileGet',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/file',
    },
    'reposFileGet',
    async () => {
      const response = await client.artifacts.reposFileGet('name', {
        account_id: 'accountId',
        namespace: 'namespace',
        ref: 'ref',
        path: 'path',
      });
    },
  );
  smokeCase(
    'artifacts.reposFork:required',
    {
      operation: 'reposFork',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/fork',
    },
    'reposFork: only required params',
    async () => {
      const artifact = await client.artifacts.reposFork('name', {
        account_id: 'accountId',
        namespace: 'namespace',
        name: '',
      });
    },
  );
  smokeCase(
    'artifacts.reposFork:all',
    {
      operation: 'reposFork',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/fork',
    },
    'reposFork: required and optional params',
    async () => {
      const artifact = await client.artifacts.reposFork('name', {
        account_id: 'accountId',
        namespace: 'namespace',
        default_branch_only: false,
        description: '',
        name: '',
        read_only: false,
      });
    },
  );
  smokeCase(
    'artifacts.reposImport:required',
    {
      operation: 'reposImport',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/import',
    },
    'reposImport: only required params',
    async () => {
      const artifact = await client.artifacts.reposImport('name', {
        account_id: 'accountId',
        namespace: 'namespace',
        url: 'https://example.com',
      });
    },
  );
  smokeCase(
    'artifacts.reposImport:all',
    {
      operation: 'reposImport',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/import',
    },
    'reposImport: required and optional params',
    async () => {
      const artifact = await client.artifacts.reposImport('name', {
        account_id: 'accountId',
        namespace: 'namespace',
        branch: 'x',
        depth: 1,
        read_only: false,
        url: 'https://example.com',
      });
    },
  );
  smokeCase(
    'artifacts.reposLogGet:required',
    {
      operation: 'reposLogGet',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/log',
    },
    'reposLogGet: only required params',
    async () => {
      const artifact = await client.artifacts.reposLogGet('name', {
        account_id: 'accountId',
        namespace: 'namespace',
      });
    },
  );
  smokeCase(
    'artifacts.reposLogGet:all',
    {
      operation: 'reposLogGet',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/log',
    },
    'reposLogGet: required and optional params',
    async () => {
      const artifact = await client.artifacts.reposLogGet('name', {
        account_id: 'accountId',
        namespace: 'namespace',
        ref: 'ref',
        limit: 1,
        offset: 1,
      });
    },
  );
  smokeCase(
    'artifacts.reposRawGet:single',
    {
      operation: 'reposRawGet',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/raw/{ref}/{path}',
    },
    'reposRawGet',
    async () => {
      const response = await client.artifacts.reposRawGet('path', {
        account_id: 'accountId',
        namespace: 'namespace',
        name: 'name',
        ref: 'ref',
      });
    },
  );
  smokeCase(
    'artifacts.repoTokensList:single',
    {
      operation: 'repoTokensList',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/tokens',
    },
    'repoTokensList',
    async () => {
      const artifact = await client.artifacts.repoTokensList('name', {
        account_id: 'accountId',
        namespace: 'namespace',
        state: 'active',
        page: 1,
        per_page: 30,
      });
    },
  );
  smokeCase(
    'artifacts.reposTreeGet:single',
    {
      operation: 'reposTreeGet',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/repos/{name}/tree/{hash}',
    },
    'reposTreeGet',
    async () => {
      const artifact = await client.artifacts.reposTreeGet('hash', {
        account_id: 'accountId',
        namespace: 'namespace',
        name: 'name',
      });
    },
  );
  smokeCase(
    'artifacts.tokensCreate:required',
    { operation: 'tokensCreate', path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/tokens' },
    'tokensCreate: only required params',
    async () => {
      const artifact = await client.artifacts.tokensCreate('namespace', {
        account_id: 'accountId',
        repo: '',
      });
    },
  );
  smokeCase(
    'artifacts.tokensCreate:all',
    { operation: 'tokensCreate', path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/tokens' },
    'tokensCreate: required and optional params',
    async () => {
      const artifact = await client.artifacts.tokensCreate('namespace', {
        account_id: 'accountId',
        repo: '',
        scope: 'read',
        ttl: 60,
      });
    },
  );
  smokeCase(
    'artifacts.tokensRevoke:single',
    {
      operation: 'tokensRevoke',
      path: '/accounts/{account_id}/artifacts/namespaces/{namespace}/tokens/{id}',
    },
    'tokensRevoke',
    async () => {
      const artifact = await client.artifacts.tokensRevoke('id', {
        account_id: 'accountId',
        namespace: 'namespace',
      });
    },
  );
});
