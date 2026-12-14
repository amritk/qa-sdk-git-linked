// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource namespaces', () => {
  smokeCase(
    'namespaces.agentMemoryList:required',
    { operation: 'agentMemoryList', path: '/accounts/{account_id}/agent-memory/namespaces' },
    'agentMemoryList: only required params',
    async () => {
      const response = await client.namespaces.agentMemoryList('accountId');
    },
  );
  smokeCase(
    'namespaces.agentMemoryList:all',
    { operation: 'agentMemoryList', path: '/accounts/{account_id}/agent-memory/namespaces' },
    'agentMemoryList: required and optional params',
    async () => {
      const response = await client.namespaces.agentMemoryList('accountId', {
        per_page: 20,
        order: 'id',
        direction: 'asc',
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'namespaces.agentMemoryCreate:single',
    { operation: 'agentMemoryCreate', path: '/accounts/{account_id}/agent-memory/namespaces' },
    'agentMemoryCreate',
    async () => {
      const response = await client.namespaces.agentMemoryCreate('accountId', {
        name: 'support-agent',
      });
    },
  );
  smokeCase(
    'namespaces.agentMemoryDelete:single',
    {
      operation: 'agentMemoryDelete',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}',
    },
    'agentMemoryDelete',
    async () => {
      const response = await client.namespaces.agentMemoryDelete('support-agent', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'namespaces.agentMemoryGet:single',
    { operation: 'agentMemoryGet', path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}' },
    'agentMemoryGet',
    async () => {
      const response = await client.namespaces.agentMemoryGet('support-agent', {
        account_id: 'accountId',
      });
    },
  );
});
