// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accounts', () => {
  smokeCase(
    'accounts.list:required',
    { operation: 'list', path: '/accounts' },
    'list: only required params',
    async () => {
      const response = await client.accounts.list({
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'accounts.list:all',
    { operation: 'list', path: '/accounts' },
    'list: required and optional params',
    async () => {
      const response = await client.accounts.list({
        name: 'example.com',
        page: 1,
        per_page: 20,
        direction: 'desc',
      });
    },
  );
  smokeCase(
    'accounts.creation:single',
    { operation: 'creation', path: '/accounts' },
    'creation',
    async () => {
      const response = await client.accounts.creation({});
    },
  );
  smokeCase(
    'accounts.batchMove:single',
    { operation: 'batchMove', path: '/accounts/move' },
    'batchMove',
    async () => {
      const account = await client.accounts.batchMove({
        account_ids: [''],
        destination_organization_id: '',
      });
    },
  );
  smokeCase(
    'accounts.deletion:single',
    { operation: 'deletion', path: '/accounts/{account_id}' },
    'deletion',
    async () => {
      const response = await client.accounts.deletion('accountId');
    },
  );
  smokeCase(
    'accounts.details:single',
    { operation: 'details', path: '/accounts/{account_id}' },
    'details',
    async () => {
      const response = await client.accounts.details('accountId');
    },
  );
  smokeCase(
    'accounts.update:single',
    { operation: 'update', path: '/accounts/{account_id}' },
    'update',
    async () => {
      const response = await client.accounts.update('accountId', {});
    },
  );
});
