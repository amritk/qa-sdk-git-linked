// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource zeroTrustUsers', () => {
  smokeCase(
    'zeroTrustUsers.list:required',
    { operation: 'list', path: '/accounts/{account_id}/access/users' },
    'list: only required params',
    async () => {
      const response = await client.zeroTrustUsers.list('accountId');
    },
  );
  smokeCase(
    'zeroTrustUsers.list:all',
    { operation: 'list', path: '/accounts/{account_id}/access/users' },
    'list: required and optional params',
    async () => {
      const response = await client.zeroTrustUsers.list('accountId', {
        name: 'name',
        email: 'email',
        search: 'search',
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.create:required',
    { operation: 'create', path: '/accounts/{account_id}/access/users' },
    'create: only required params',
    async () => {
      const response = await client.zeroTrustUsers.create('accountId', {
        email: {},
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.create:all',
    { operation: 'create', path: '/accounts/{account_id}/access/users' },
    'create: required and optional params',
    async () => {
      const response = await client.zeroTrustUsers.create('accountId', {
        email: {},
        name: {},
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/access/users/{user_id}' },
    'delete',
    async () => {
      const response = await client.zeroTrustUsers.delete('userId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.retrieve:single',
    { operation: 'retrieve', path: '/accounts/{account_id}/access/users/{user_id}' },
    'retrieve',
    async () => {
      const response = await client.zeroTrustUsers.retrieve('userId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.update:single',
    { operation: 'update', path: '/accounts/{account_id}/access/users/{user_id}' },
    'update',
    async () => {
      const response = await client.zeroTrustUsers.update('userId', {
        account_id: {},
        email: {},
        name: {},
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.listActiveSessions:single',
    {
      operation: 'listActiveSessions',
      path: '/accounts/{account_id}/access/users/{user_id}/active_sessions',
    },
    'listActiveSessions',
    async () => {
      const response = await client.zeroTrustUsers.listActiveSessions('userId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.retrieveActiveSession:single',
    {
      operation: 'retrieveActiveSession',
      path: '/accounts/{account_id}/access/users/{user_id}/active_sessions/{nonce}',
    },
    'retrieveActiveSession',
    async () => {
      const response = await client.zeroTrustUsers.retrieveActiveSession('nonce', {
        user_id: {},
        account_id: {},
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.listFailedLogins:single',
    { operation: 'listFailedLogins', path: '/accounts/{account_id}/access/users/{user_id}/failed_logins' },
    'listFailedLogins',
    async () => {
      const response = await client.zeroTrustUsers.listFailedLogins('userId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.listLastSeenIdentity:single',
    {
      operation: 'listLastSeenIdentity',
      path: '/accounts/{account_id}/access/users/{user_id}/last_seen_identity',
    },
    'listLastSeenIdentity',
    async () => {
      const response = await client.zeroTrustUsers.listLastSeenIdentity('userId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'zeroTrustUsers.deleteMfaAuthenticator:single',
    {
      operation: 'deleteMfaAuthenticator',
      path: '/accounts/{account_id}/access/users/{user_id}/mfa_authenticators/{authenticator_id}',
    },
    'deleteMfaAuthenticator',
    async () => {
      const response = await client.zeroTrustUsers.deleteMfaAuthenticator('authenticatorId', {
        user_id: {},
        account_id: {},
      });
    },
  );
});
