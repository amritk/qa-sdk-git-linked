// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource cloudflareTunnel', () => {
  smokeCase(
    'cloudflareTunnel.list:required',
    { operation: 'list', path: '/accounts/{account_id}/cfd_tunnel' },
    'list: only required params',
    async () => {
      const response = await client.cloudflareTunnel.list('accountId');
    },
  );
  smokeCase(
    'cloudflareTunnel.list:all',
    { operation: 'list', path: '/accounts/{account_id}/cfd_tunnel' },
    'list: required and optional params',
    async () => {
      const response = await client.cloudflareTunnel.list('accountId', {
        name: {},
        is_deleted: true,
        existed_at: {},
        uuid: {},
        was_active_at: '2009-11-10T23:00:00Z',
        was_inactive_at: '2009-11-10T23:00:00Z',
        include_prefix: 'vpc1-',
        exclude_prefix: 'vpc1-',
        status: {},
        per_page: {},
        page: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.createA:required',
    { operation: 'createA', path: '/accounts/{account_id}/cfd_tunnel' },
    'createA: only required params',
    async () => {
      const response = await client.cloudflareTunnel.createA('accountId', {
        name: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.createA:all',
    { operation: 'createA', path: '/accounts/{account_id}/cfd_tunnel' },
    'createA: required and optional params',
    async () => {
      const response = await client.cloudflareTunnel.createA('accountId', {
        config_src: {},
        name: {},
        tunnel_secret: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.deleteA:single',
    { operation: 'deleteA', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}' },
    'deleteA',
    async () => {
      const response = await client.cloudflareTunnel.deleteA('tunnelId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.retrieveA:single',
    { operation: 'retrieveA', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}' },
    'retrieveA',
    async () => {
      const response = await client.cloudflareTunnel.retrieveA('tunnelId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.updateA:required',
    { operation: 'updateA', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}' },
    'updateA: only required params',
    async () => {
      const response = await client.cloudflareTunnel.updateA('tunnelId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.updateA:all',
    { operation: 'updateA', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}' },
    'updateA: required and optional params',
    async () => {
      const response = await client.cloudflareTunnel.updateA('tunnelId', {
        account_id: {},
        name: {},
        tunnel_secret: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.cleanUpConnections:required',
    { operation: 'cleanUpConnections', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}/connections' },
    'cleanUpConnections: only required params',
    async () => {
      const response = await client.cloudflareTunnel.cleanUpConnections('tunnelId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.cleanUpConnections:all',
    { operation: 'cleanUpConnections', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}/connections' },
    'cleanUpConnections: required and optional params',
    async () => {
      const response = await client.cloudflareTunnel.cleanUpConnections('tunnelId', {
        account_id: {},
        client_id: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.listConnections:single',
    { operation: 'listConnections', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}/connections' },
    'listConnections',
    async () => {
      const response = await client.cloudflareTunnel.listConnections('tunnelId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.retrieveConnector:single',
    {
      operation: 'retrieveConnector',
      path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}/connectors/{connector_id}',
    },
    'retrieveConnector',
    async () => {
      const response = await client.cloudflareTunnel.retrieveConnector('connectorId', {
        account_id: {},
        tunnel_id: {},
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.createAManagementToken:single',
    { operation: 'createAManagementToken', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}/management' },
    'createAManagementToken',
    async () => {
      const response = await client.cloudflareTunnel.createAManagementToken('tunnelId', {
        account_id: {},
        resources: [{}],
      });
    },
  );
  smokeCase(
    'cloudflareTunnel.listAToken:single',
    { operation: 'listAToken', path: '/accounts/{account_id}/cfd_tunnel/{tunnel_id}/token' },
    'listAToken',
    async () => {
      const response = await client.cloudflareTunnel.listAToken('tunnelId', {
        account_id: {},
      });
    },
  );
});
