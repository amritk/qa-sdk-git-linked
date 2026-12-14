// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGatewayEvaluations', () => {
  smokeCase(
    'aiGatewayEvaluations.aigConfigListEvaluators:single',
    { operation: 'aigConfigListEvaluators', path: '/accounts/{account_id}/ai-gateway/evaluation-types' },
    'aigConfigListEvaluators',
    async () => {
      const aiGatewayEvaluation = await client.aiGatewayEvaluations.aigConfigListEvaluators(
        '0d37909e38d3e99c29fa2cd343ac421a',
        {
          page: 1,
          per_page: 20,
          order_by: 'mandatory',
          order_by_direction: 'desc',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayEvaluations.aigConfigList:required',
    {
      operation: 'aigConfigList',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/evaluations',
    },
    'aigConfigList: only required params',
    async () => {
      const aiGatewayEvaluation = await client.aiGatewayEvaluations.aigConfigList('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiGatewayEvaluations.aigConfigList:all',
    {
      operation: 'aigConfigList',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/evaluations',
    },
    'aigConfigList: required and optional params',
    async () => {
      const aiGatewayEvaluation = await client.aiGatewayEvaluations.aigConfigList('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        page: 1,
        per_page: 20,
        name: 'name',
        processed: true,
        search: 'search',
      });
    },
  );
  smokeCase(
    'aiGatewayEvaluations.aigConfigCreate:single',
    {
      operation: 'aigConfigCreate',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/evaluations',
    },
    'aigConfigCreate',
    async () => {
      const aiGatewayEvaluation = await client.aiGatewayEvaluations.aigConfigCreate('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        dataset_ids: [''],
        evaluation_type_ids: [''],
        name: '',
      });
    },
  );
  smokeCase(
    'aiGatewayEvaluations.aigConfigDelete:single',
    {
      operation: 'aigConfigDelete',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/evaluations/{id}',
    },
    'aigConfigDelete',
    async () => {
      const aiGatewayEvaluation = await client.aiGatewayEvaluations.aigConfigDelete('id', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        gateway_id: 'my-gateway',
      });
    },
  );
  smokeCase(
    'aiGatewayEvaluations.aigConfigFetch:single',
    {
      operation: 'aigConfigFetch',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/evaluations/{id}',
    },
    'aigConfigFetch',
    async () => {
      const aiGatewayEvaluation = await client.aiGatewayEvaluations.aigConfigFetch('id', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        gateway_id: 'my-gateway',
      });
    },
  );
});
