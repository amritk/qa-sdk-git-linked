// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource memory', () => {
  smokeCase(
    'memory.agentProfileList:required',
    {
      operation: 'agentProfileList',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles',
    },
    'agentProfileList: only required params',
    async () => {
      const memory = await client.memory.agentProfileList('support-agent', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'memory.agentProfileList:all',
    {
      operation: 'agentProfileList',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles',
    },
    'agentProfileList: required and optional params',
    async () => {
      const memory = await client.memory.agentProfileList('support-agent', {
        account_id: 'accountId',
        per_page: 20,
        cursor: 'eyJ2IjoxLCJuIjoibXktcHJvZmlsZSJ9',
      });
    },
  );
  smokeCase(
    'memory.agentProfileDelete:single',
    {
      operation: 'agentProfileDelete',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}',
    },
    'agentProfileDelete',
    async () => {
      const memory = await client.memory.agentProfileDelete('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
      });
    },
  );
  smokeCase(
    'memory.agentIngest:required',
    {
      operation: 'agentIngest',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/ingest',
    },
    'agentIngest: only required params',
    async () => {
      const memory = await client.memory.agentIngest('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        messages: [
          {
            content: 'I really prefer dark mode in the dashboard.',
            role: 'user',
          },
        ],
      });
    },
  );
  smokeCase(
    'memory.agentIngest:all',
    {
      operation: 'agentIngest',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/ingest',
    },
    'agentIngest: required and optional params',
    async () => {
      const memory = await client.memory.agentIngest('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        messages: [
          {
            content: 'I really prefer dark mode in the dashboard.',
            role: 'user',
          },
        ],
        sessionId: 'chat-session-42',
      });
    },
  );
  smokeCase(
    'memory.agentList:required',
    {
      operation: 'agentList',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/memories',
    },
    'agentList: only required params',
    async () => {
      const memory = await client.memory.agentList('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
      });
    },
  );
  smokeCase(
    'memory.agentList:all',
    {
      operation: 'agentList',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/memories',
    },
    'agentList: required and optional params',
    async () => {
      const memory = await client.memory.agentList('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        per_page: 20,
        cursor: '01JSGCEXAMP1E0000000000000',
        session_id: 'chat-session-42',
        type: 'fact',
      });
    },
  );
  smokeCase(
    'memory.agentDelete:single',
    {
      operation: 'agentDelete',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/memories/{memory_id}',
    },
    'agentDelete',
    async () => {
      const memory = await client.memory.agentDelete('01JSGCEXAMP1E0000000000000', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        profile_name: 'my-profile',
      });
    },
  );
  smokeCase(
    'memory.agentGet:single',
    {
      operation: 'agentGet',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/memories/{memory_id}',
    },
    'agentGet',
    async () => {
      const memory = await client.memory.agentGet('01JSGCEXAMP1E0000000000000', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        profile_name: 'my-profile',
      });
    },
  );
  smokeCase(
    'memory.agentRecall:required',
    {
      operation: 'agentRecall',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/recall',
    },
    'agentRecall: only required params',
    async () => {
      const memory = await client.memory.agentRecall('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        query: 'What are my UI preferences?',
      });
    },
  );
  smokeCase(
    'memory.agentRecall:all',
    {
      operation: 'agentRecall',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/recall',
    },
    'agentRecall: required and optional params',
    async () => {
      const memory = await client.memory.agentRecall('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        query: 'What are my UI preferences?',
        referenceDate: '2025-09-21T00:00:00Z',
        responseLength: 'short',
        thinkingLevel: 'medium',
      });
    },
  );
  smokeCase(
    'memory.agentRemember:required',
    {
      operation: 'agentRemember',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/remember',
    },
    'agentRemember: only required params',
    async () => {
      const memory = await client.memory.agentRemember('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        content: 'I prefer dark mode in the dashboard.',
      });
    },
  );
  smokeCase(
    'memory.agentRemember:all',
    {
      operation: 'agentRemember',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/remember',
    },
    'agentRemember: required and optional params',
    async () => {
      const memory = await client.memory.agentRemember('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        content: 'I prefer dark mode in the dashboard.',
        sessionId: 'chat-session-42',
      });
    },
  );
  smokeCase(
    'memory.agentSessionDelete:single',
    {
      operation: 'agentSessionDelete',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/sessions/{session_id}',
    },
    'agentSessionDelete',
    async () => {
      const memory = await client.memory.agentSessionDelete('chat-session-44', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        profile_name: 'my-profile',
      });
    },
  );
  smokeCase(
    'memory.agentSummary:required',
    {
      operation: 'agentSummary',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/summary',
    },
    'agentSummary: only required params',
    async () => {
      const memory = await client.memory.agentSummary('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
      });
    },
  );
  smokeCase(
    'memory.agentSummary:all',
    {
      operation: 'agentSummary',
      path: '/accounts/{account_id}/agent-memory/namespaces/{namespace_name}/profiles/{profile_name}/summary',
    },
    'agentSummary: required and optional params',
    async () => {
      const memory = await client.memory.agentSummary('my-profile', {
        account_id: 'accountId',
        namespace_name: 'support-agent',
        sessionId: 'chat-session-42',
      });
    },
  );
});
