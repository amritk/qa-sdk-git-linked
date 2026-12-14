// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGatewayLogs', () => {
  smokeCase(
    'aiGatewayLogs.aigConfigDelete:required',
    { operation: 'aigConfigDelete', path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/logs' },
    'aigConfigDelete: only required params',
    async () => {
      const aiGatewayLog = await client.aiGatewayLogs.aigConfigDelete('my-gateway', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        order_by: 'created_at',
        order_by_direction: 'asc',
        limit: 10000,
      });
    },
  );
  smokeCase(
    'aiGatewayLogs.aigConfigDelete:all',
    { operation: 'aigConfigDelete', path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/logs' },
    'aigConfigDelete: required and optional params',
    async () => {
      const aiGatewayLog = await client.aiGatewayLogs.aigConfigDelete('my-gateway', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        order_by: 'created_at',
        order_by_direction: 'asc',
        filters: [
          {
            key: 'id',
            operator: 'eq',
            value: [''],
          },
        ],
        limit: 10000,
      });
    },
  );
  smokeCase(
    'aiGatewayLogs.aigConfigList:required',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/logs' },
    'aigConfigList: only required params',
    async () => {
      const aiGatewayLog = await client.aiGatewayLogs.aigConfigList('my-gateway', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        page: 1,
        per_page: 20,
        order_by: 'created_at',
        order_by_direction: 'desc',
      });
    },
  );
  smokeCase(
    'aiGatewayLogs.aigConfigList:all',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/logs' },
    'aigConfigList: required and optional params',
    async () => {
      const aiGatewayLog = await client.aiGatewayLogs.aigConfigList('my-gateway', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        search: 'search',
        page: 1,
        per_page: 20,
        order_by: 'created_at',
        order_by_direction: 'desc',
        filters: [
          {
            key: 'id',
            operator: 'eq',
            value: [''],
          },
        ],
        meta_info: true,
        direction: 'asc',
        start_date: '2024-01-01T00:00:00.000Z',
        end_date: '2024-01-01T00:00:00.000Z',
        min_cost: 1,
        max_cost: 1,
        min_tokens_in: 1,
        max_tokens_in: 1,
        min_tokens_out: 1,
        max_tokens_out: 1,
        min_total_tokens: 1,
        max_total_tokens: 1,
        min_duration: 1,
        max_duration: 1,
        feedback: -1,
        success: true,
        cached: true,
        model: 'model',
        model_type: 'modelType',
        provider: 'provider',
        request_content_type: 'requestContentType',
        response_content_type: 'responseContentType',
      });
    },
  );
  smokeCase(
    'aiGatewayLogs.aigConfigGetDetail:single',
    {
      operation: 'aigConfigGetDetail',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/logs/{id}',
    },
    'aigConfigGetDetail',
    async () => {
      const aiGatewayLog = await client.aiGatewayLogs.aigConfigGetDetail('id', {
        gateway_id: 'my-gateway',
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
      });
    },
  );
  smokeCase(
    'aiGatewayLogs.aigConfigPatch:required',
    {
      operation: 'aigConfigPatch',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/logs/{id}',
    },
    'aigConfigPatch: only required params',
    async () => {
      const aiGatewayLog = await client.aiGatewayLogs.aigConfigPatch('id', {
        gateway_id: 'my-gateway',
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
      });
    },
  );
  smokeCase(
    'aiGatewayLogs.aigConfigPatch:all',
    {
      operation: 'aigConfigPatch',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/logs/{id}',
    },
    'aigConfigPatch: required and optional params',
    async () => {
      const aiGatewayLog = await client.aiGatewayLogs.aigConfigPatch('id', {
        gateway_id: 'my-gateway',
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        feedback: 0,
        metadata: {},
        score: 0,
      });
    },
  );
  smokeCase(
    'aiGatewayLogs.aigConfigGetRequest:single',
    {
      operation: 'aigConfigGetRequest',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/logs/{id}/request',
    },
    'aigConfigGetRequest',
    async () => {
      const aiGatewayLog = await client.aiGatewayLogs.aigConfigGetRequest('id', {
        gateway_id: 'my-gateway',
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
      });
    },
  );
  smokeCase(
    'aiGatewayLogs.aigConfigGetResponse:single',
    {
      operation: 'aigConfigGetResponse',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/logs/{id}/response',
    },
    'aigConfigGetResponse',
    async () => {
      const aiGatewayLog = await client.aiGatewayLogs.aigConfigGetResponse('id', {
        gateway_id: 'my-gateway',
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
      });
    },
  );
});
