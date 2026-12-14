// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessServiceTokens', () => {
  smokeCase(
    'accessServiceTokens.list:required',
    { operation: 'list', path: '/accounts/{account_id}/access/service_tokens' },
    'list: only required params',
    async () => {
      const response = await client.accessServiceTokens.list('accountId');
    },
  );
  smokeCase(
    'accessServiceTokens.list:all',
    { operation: 'list', path: '/accounts/{account_id}/access/service_tokens' },
    'list: required and optional params',
    async () => {
      const response = await client.accessServiceTokens.list('accountId', {
        name: 'name',
        search: 'search',
      });
    },
  );
  smokeCase(
    'accessServiceTokens.createA:required',
    { operation: 'createA', path: '/accounts/{account_id}/access/service_tokens' },
    'createA: only required params',
    async () => {
      const response = await client.accessServiceTokens.createA('accountId', {
        name: {},
      });
    },
  );
  smokeCase(
    'accessServiceTokens.createA:all',
    { operation: 'createA', path: '/accounts/{account_id}/access/service_tokens' },
    'createA: required and optional params',
    async () => {
      const response = await client.accessServiceTokens.createA('accountId', {
        client_secret_version: {},
        duration: {},
        enabled: {},
        name: {},
        previous_client_secret_expires_at: {},
      });
    },
  );
  smokeCase(
    'accessServiceTokens.deleteA:single',
    { operation: 'deleteA', path: '/accounts/{account_id}/access/service_tokens/{service_token_id}' },
    'deleteA',
    async () => {
      const response = await client.accessServiceTokens.deleteA('serviceTokenId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessServiceTokens.retrieveA:single',
    { operation: 'retrieveA', path: '/accounts/{account_id}/access/service_tokens/{service_token_id}' },
    'retrieveA',
    async () => {
      const response = await client.accessServiceTokens.retrieveA('serviceTokenId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessServiceTokens.updateA:required',
    { operation: 'updateA', path: '/accounts/{account_id}/access/service_tokens/{service_token_id}' },
    'updateA: only required params',
    async () => {
      const response = await client.accessServiceTokens.updateA('serviceTokenId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessServiceTokens.updateA:all',
    { operation: 'updateA', path: '/accounts/{account_id}/access/service_tokens/{service_token_id}' },
    'updateA: required and optional params',
    async () => {
      const response = await client.accessServiceTokens.updateA('serviceTokenId', {
        account_id: {},
        client_secret_version: {},
        duration: {},
        enabled: {},
        name: {},
        previous_client_secret_expires_at: {},
      });
    },
  );
  smokeCase(
    'accessServiceTokens.refreshA:single',
    {
      operation: 'refreshA',
      path: '/accounts/{account_id}/access/service_tokens/{service_token_id}/refresh',
    },
    'refreshA',
    async () => {
      const response = await client.accessServiceTokens.refreshA('serviceTokenId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessServiceTokens.rotateA:required',
    { operation: 'rotateA', path: '/accounts/{account_id}/access/service_tokens/{service_token_id}/rotate' },
    'rotateA: only required params',
    async () => {
      const response = await client.accessServiceTokens.rotateA('serviceTokenId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessServiceTokens.rotateA:all',
    { operation: 'rotateA', path: '/accounts/{account_id}/access/service_tokens/{service_token_id}/rotate' },
    'rotateA: required and optional params',
    async () => {
      const response = await client.accessServiceTokens.rotateA('serviceTokenId', {
        account_id: {},
        previous_client_secret_expires_at: '2014-01-01T05:20:00.12345Z',
      });
    },
  );
});
