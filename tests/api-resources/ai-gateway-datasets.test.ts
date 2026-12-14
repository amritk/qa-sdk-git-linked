// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGatewayDatasets', () => {
  smokeCase(
    'aiGatewayDatasets.aigConfigList:required',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/datasets' },
    'aigConfigList: only required params',
    async () => {
      const aiGatewayDataset = await client.aiGatewayDatasets.aigConfigList('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiGatewayDatasets.aigConfigList:all',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/datasets' },
    'aigConfigList: required and optional params',
    async () => {
      const aiGatewayDataset = await client.aiGatewayDatasets.aigConfigList('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        page: 1,
        per_page: 20,
        name: 'name',
        enable: true,
        search: 'search',
      });
    },
  );
  smokeCase(
    'aiGatewayDatasets.aigConfigCreate:single',
    {
      operation: 'aigConfigCreate',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/datasets',
    },
    'aigConfigCreate',
    async () => {
      const aiGatewayDataset = await client.aiGatewayDatasets.aigConfigCreate('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        enable: false,
        filters: [
          {
            key: 'created_at',
            operator: 'eq',
            value: [''],
          },
        ],
        name: '',
      });
    },
  );
  smokeCase(
    'aiGatewayDatasets.aigConfigDelete:single',
    {
      operation: 'aigConfigDelete',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/datasets/{id}',
    },
    'aigConfigDelete',
    async () => {
      const aiGatewayDataset = await client.aiGatewayDatasets.aigConfigDelete('id', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        gateway_id: 'my-gateway',
      });
    },
  );
  smokeCase(
    'aiGatewayDatasets.aigConfigFetch:single',
    {
      operation: 'aigConfigFetch',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/datasets/{id}',
    },
    'aigConfigFetch',
    async () => {
      const aiGatewayDataset = await client.aiGatewayDatasets.aigConfigFetch('id', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        gateway_id: 'my-gateway',
      });
    },
  );
  smokeCase(
    'aiGatewayDatasets.aigConfigUpdate:single',
    {
      operation: 'aigConfigUpdate',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/datasets/{id}',
    },
    'aigConfigUpdate',
    async () => {
      const aiGatewayDataset = await client.aiGatewayDatasets.aigConfigUpdate('id', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        gateway_id: 'my-gateway',
        enable: false,
        filters: [
          {
            key: 'created_at',
            operator: 'eq',
            value: [''],
          },
        ],
        name: '',
      });
    },
  );
});
