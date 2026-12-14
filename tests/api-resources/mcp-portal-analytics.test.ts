// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource mcpPortalAnalytics', () => {
  smokeCase(
    'mcpPortalAnalytics.apiToolCallTimeseries:required',
    {
      operation: 'apiToolCallTimeseries',
      path: '/accounts/{account_id}/access/ai-controls/mcp/analytics/portals/{portal_id}/tool-calls/timeseries',
    },
    'apiToolCallTimeseries: only required params',
    async () => {
      const mcpPortalAnalytic = await client.mcpPortalAnalytics.apiToolCallTimeseries('portalId', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
        granularity: 'daily',
        aggregate: 'false',
        tz: 'utc',
      });
    },
  );
  smokeCase(
    'mcpPortalAnalytics.apiToolCallTimeseries:all',
    {
      operation: 'apiToolCallTimeseries',
      path: '/accounts/{account_id}/access/ai-controls/mcp/analytics/portals/{portal_id}/tool-calls/timeseries',
    },
    'apiToolCallTimeseries: required and optional params',
    async () => {
      const mcpPortalAnalytic = await client.mcpPortalAnalytics.apiToolCallTimeseries('portalId', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
        granularity: 'daily',
        aggregate: 'false',
        tz: 'utc',
        days: 1,
      });
    },
  );
  smokeCase(
    'mcpPortalAnalytics.apiServerToolCallTimeseries:required',
    {
      operation: 'apiServerToolCallTimeseries',
      path: '/accounts/{account_id}/access/ai-controls/mcp/analytics/servers/{server_id}/tool-calls/timeseries',
    },
    'apiServerToolCallTimeseries: only required params',
    async () => {
      const mcpPortalAnalytic = await client.mcpPortalAnalytics.apiServerToolCallTimeseries('serverId', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
        granularity: 'daily',
        aggregate: 'false',
        tz: 'utc',
      });
    },
  );
  smokeCase(
    'mcpPortalAnalytics.apiServerToolCallTimeseries:all',
    {
      operation: 'apiServerToolCallTimeseries',
      path: '/accounts/{account_id}/access/ai-controls/mcp/analytics/servers/{server_id}/tool-calls/timeseries',
    },
    'apiServerToolCallTimeseries: required and optional params',
    async () => {
      const mcpPortalAnalytic = await client.mcpPortalAnalytics.apiServerToolCallTimeseries('serverId', {
        account_id: 'a86a8f5c339544d7bdc89926de14fb8c',
        granularity: 'daily',
        aggregate: 'false',
        tz: 'utc',
        days: 1,
      });
    },
  );
  smokeCase(
    'mcpPortalAnalytics.apiAccountToolCallTimeseries:required',
    {
      operation: 'apiAccountToolCallTimeseries',
      path: '/accounts/{account_id}/access/ai-controls/mcp/analytics/tool-calls/timeseries',
    },
    'apiAccountToolCallTimeseries: only required params',
    async () => {
      const mcpPortalAnalytic = await client.mcpPortalAnalytics.apiAccountToolCallTimeseries(
        'a86a8f5c339544d7bdc89926de14fb8c',
        {
          granularity: 'daily',
          aggregate: 'false',
          tz: 'utc',
        },
      );
    },
  );
  smokeCase(
    'mcpPortalAnalytics.apiAccountToolCallTimeseries:all',
    {
      operation: 'apiAccountToolCallTimeseries',
      path: '/accounts/{account_id}/access/ai-controls/mcp/analytics/tool-calls/timeseries',
    },
    'apiAccountToolCallTimeseries: required and optional params',
    async () => {
      const mcpPortalAnalytic = await client.mcpPortalAnalytics.apiAccountToolCallTimeseries(
        'a86a8f5c339544d7bdc89926de14fb8c',
        {
          granularity: 'daily',
          aggregate: 'false',
          tz: 'utc',
          days: 1,
        },
      );
    },
  );
});
