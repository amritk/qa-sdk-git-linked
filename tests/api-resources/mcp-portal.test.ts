// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource mcpPortal', () => {
  smokeCase(
    'mcpPortal.apiList:required',
    { operation: 'apiList', path: '/accounts/{account_id}/access/ai-controls/mcp/portals' },
    'apiList: only required params',
    async () => {
      const mcpPortal = await client.mcpPortal.apiList('a86a8f5c339544d7bdc89926de14fb8c', {
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'mcpPortal.apiList:all',
    { operation: 'apiList', path: '/accounts/{account_id}/access/ai-controls/mcp/portals' },
    'apiList: required and optional params',
    async () => {
      const mcpPortal = await client.mcpPortal.apiList('a86a8f5c339544d7bdc89926de14fb8c', {
        page: 1,
        per_page: 20,
        search: 'search',
      });
    },
  );
  smokeCase(
    'mcpPortal.apiCreate:required',
    { operation: 'apiCreate', path: '/accounts/{account_id}/access/ai-controls/mcp/portals' },
    'apiCreate: only required params',
    async () => {
      const mcpPortal = await client.mcpPortal.apiCreate('a86a8f5c339544d7bdc89926de14fb8c', {
        hostname: 'example.com',
        id: 'my-mcp-portal',
        name: 'My MCP Portal',
        secure_web_gateway: false,
      });
    },
  );
  smokeCase(
    'mcpPortal.apiCreate:all',
    { operation: 'apiCreate', path: '/accounts/{account_id}/access/ai-controls/mcp/portals' },
    'apiCreate: required and optional params',
    async () => {
      const mcpPortal = await client.mcpPortal.apiCreate('a86a8f5c339544d7bdc89926de14fb8c', {
        allow_code_mode: true,
        code_mode: 'opt_in',
        description: 'This is my custom MCP Portal',
        hostname: 'example.com',
        id: 'my-mcp-portal',
        name: 'My MCP Portal',
        secure_web_gateway: false,
        servers: [
          {
            server_id: 'my-mcp-server',
          },
        ],
      });
    },
  );
  smokeCase(
    'mcpPortal.apiDelete:single',
    { operation: 'apiDelete', path: '/accounts/{account_id}/access/ai-controls/mcp/portals/{id}' },
    'apiDelete',
    async () => {
      const mcpPortal = await client.mcpPortal.apiDelete('my-mcp-portal', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
      });
    },
  );
  smokeCase(
    'mcpPortal.apiFetchGateways:single',
    { operation: 'apiFetchGateways', path: '/accounts/{account_id}/access/ai-controls/mcp/portals/{id}' },
    'apiFetchGateways',
    async () => {
      const mcpPortal = await client.mcpPortal.apiFetchGateways('my-mcp-portal', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
      });
    },
  );
  smokeCase(
    'mcpPortal.apiUpdate:required',
    { operation: 'apiUpdate', path: '/accounts/{account_id}/access/ai-controls/mcp/portals/{id}' },
    'apiUpdate: only required params',
    async () => {
      const mcpPortal = await client.mcpPortal.apiUpdate('my-mcp-portal', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
        secure_web_gateway: false,
      });
    },
  );
  smokeCase(
    'mcpPortal.apiUpdate:all',
    { operation: 'apiUpdate', path: '/accounts/{account_id}/access/ai-controls/mcp/portals/{id}' },
    'apiUpdate: required and optional params',
    async () => {
      const mcpPortal = await client.mcpPortal.apiUpdate('my-mcp-portal', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
        allow_code_mode: true,
        code_mode: 'opt_in',
        description: 'This is my custom MCP Portal',
        hostname: 'example.com',
        name: 'My MCP Portal',
        secure_web_gateway: false,
        servers: [
          {
            server_id: 'my-mcp-server',
          },
        ],
      });
    },
  );
  smokeCase(
    'mcpPortal.apiEffectiveRedirectUri:single',
    {
      operation: 'apiEffectiveRedirectUri',
      path: '/accounts/{account_id}/access/ai-controls/mcp/portals/{portal_id}/servers/{server_id}/effective-redirect-uri',
    },
    'apiEffectiveRedirectUri',
    async () => {
      const mcpPortal = await client.mcpPortal.apiEffectiveRedirectURI('my-mcp-server', {
        portal_id: 'my-mcp-portal',
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
      });
    },
  );
});
