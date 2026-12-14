// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource mcpPortalServers', () => {
  smokeCase(
    'mcpPortalServers.apiList:required',
    { operation: 'apiList', path: '/accounts/{account_id}/access/ai-controls/mcp/servers' },
    'apiList: only required params',
    async () => {
      const mcpPortalServer = await client.mcpPortalServers.apiList('a86a8f5c339544d7bdc89926de14fb8c', {
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'mcpPortalServers.apiList:all',
    { operation: 'apiList', path: '/accounts/{account_id}/access/ai-controls/mcp/servers' },
    'apiList: required and optional params',
    async () => {
      const mcpPortalServer = await client.mcpPortalServers.apiList('a86a8f5c339544d7bdc89926de14fb8c', {
        page: 1,
        per_page: 20,
        search: 'search',
      });
    },
  );
  smokeCase(
    'mcpPortalServers.apiCreate:required',
    { operation: 'apiCreate', path: '/accounts/{account_id}/access/ai-controls/mcp/servers' },
    'apiCreate: only required params',
    async () => {
      const mcpPortalServer = await client.mcpPortalServers.apiCreate('a86a8f5c339544d7bdc89926de14fb8c', {
        auth_type: 'unauthenticated',
        hostname: 'https://example.com/mcp',
        id: 'my-mcp-server',
        is_shared_oauth_callback_enabled: false,
        name: 'My MCP Server',
        secure_web_gateway: false,
      });
    },
  );
  smokeCase(
    'mcpPortalServers.apiCreate:all',
    { operation: 'apiCreate', path: '/accounts/{account_id}/access/ai-controls/mcp/servers' },
    'apiCreate: required and optional params',
    async () => {
      const mcpPortalServer = await client.mcpPortalServers.apiCreate('a86a8f5c339544d7bdc89926de14fb8c', {
        auth_credentials: 'sk-my-bearer-token',
        auth_type: 'unauthenticated',
        client_secret: '',
        description: 'This is one remote MCP server',
        hostname: 'https://example.com/mcp',
        id: 'my-mcp-server',
        is_shared_oauth_callback_enabled: false,
        name: 'My MCP Server',
        secure_web_gateway: false,
        updated_prompts: [
          {
            name: '',
          },
        ],
        updated_tools: [
          {
            name: '',
          },
        ],
      });
    },
  );
  smokeCase(
    'mcpPortalServers.apiDelete:single',
    { operation: 'apiDelete', path: '/accounts/{account_id}/access/ai-controls/mcp/servers/{id}' },
    'apiDelete',
    async () => {
      const mcpPortalServer = await client.mcpPortalServers.apiDelete('my-mcp-server', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
      });
    },
  );
  smokeCase(
    'mcpPortalServers.apiFetch:single',
    { operation: 'apiFetch', path: '/accounts/{account_id}/access/ai-controls/mcp/servers/{id}' },
    'apiFetch',
    async () => {
      const mcpPortalServer = await client.mcpPortalServers.apiFetch('my-mcp-server', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
      });
    },
  );
  smokeCase(
    'mcpPortalServers.apiUpdate:required',
    { operation: 'apiUpdate', path: '/accounts/{account_id}/access/ai-controls/mcp/servers/{id}' },
    'apiUpdate: only required params',
    async () => {
      const mcpPortalServer = await client.mcpPortalServers.apiUpdate('my-mcp-server', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
        is_shared_oauth_callback_enabled: false,
        secure_web_gateway: false,
      });
    },
  );
  smokeCase(
    'mcpPortalServers.apiUpdate:all',
    { operation: 'apiUpdate', path: '/accounts/{account_id}/access/ai-controls/mcp/servers/{id}' },
    'apiUpdate: required and optional params',
    async () => {
      const mcpPortalServer = await client.mcpPortalServers.apiUpdate('my-mcp-server', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
        auth_credentials: 'sk-my-bearer-token',
        client_secret: '',
        description: 'This is one remote MCP server',
        is_shared_oauth_callback_enabled: false,
        name: 'My MCP Server',
        secure_web_gateway: false,
        updated_prompts: [
          {
            name: '',
          },
        ],
        updated_tools: [
          {
            name: '',
          },
        ],
      });
    },
  );
  smokeCase(
    'mcpPortalServers.apiSync:single',
    { operation: 'apiSync', path: '/accounts/{account_id}/access/ai-controls/mcp/servers/{id}/sync' },
    'apiSync',
    async () => {
      const mcpPortalServer = await client.mcpPortalServers.apiSync('my-mcp-server', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
      });
    },
  );
});
