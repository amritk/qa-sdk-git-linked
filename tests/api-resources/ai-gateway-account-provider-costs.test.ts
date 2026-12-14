// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGatewayAccountProviderCosts', () => {
  smokeCase(
    'aiGatewayAccountProviderCosts.aigConfigList:required',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/custom-providers/costs' },
    'aigConfigList: only required params',
    async () => {
      const aiGatewayAccountProviderCost = await client.aiGatewayAccountProviderCosts.aigConfigList(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          page: 1,
          per_page: 20,
          model_rule: 'equals',
          cost_type: 'tokens',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviderCosts.aigConfigList:all',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/custom-providers/costs' },
    'aigConfigList: required and optional params',
    async () => {
      const aiGatewayAccountProviderCost = await client.aiGatewayAccountProviderCosts.aigConfigList(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          page: 1,
          per_page: 20,
          enable: true,
          account_provider_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          model_rule: 'equals',
          cost_type: 'tokens',
          search: 'search',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviderCosts.aigConfigCreate:required',
    { operation: 'aigConfigCreate', path: '/accounts/{account_id}/ai-gateway/custom-providers/costs' },
    'aigConfigCreate: only required params',
    async () => {
      const aiGatewayAccountProviderCost = await client.aiGatewayAccountProviderCosts.aigConfigCreate(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          account_provider_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          cost_type: 'tokens',
          model: '',
          model_rule: 'equals',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviderCosts.aigConfigCreate:all',
    { operation: 'aigConfigCreate', path: '/accounts/{account_id}/ai-gateway/custom-providers/costs' },
    'aigConfigCreate: required and optional params',
    async () => {
      const aiGatewayAccountProviderCost = await client.aiGatewayAccountProviderCosts.aigConfigCreate(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          account_provider_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          cost_in: 0,
          cost_out: 0,
          cost_type: 'tokens',
          enable: false,
          model: '',
          model_rule: 'equals',
          token_pricing: {},
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviderCosts.aigConfigDelete:single',
    { operation: 'aigConfigDelete', path: '/accounts/{account_id}/ai-gateway/custom-providers/costs/{id}' },
    'aigConfigDelete',
    async () => {
      const aiGatewayAccountProviderCost = await client.aiGatewayAccountProviderCosts.aigConfigDelete(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviderCosts.aigConfigFetch:single',
    { operation: 'aigConfigFetch', path: '/accounts/{account_id}/ai-gateway/custom-providers/costs/{id}' },
    'aigConfigFetch',
    async () => {
      const aiGatewayAccountProviderCost = await client.aiGatewayAccountProviderCosts.aigConfigFetch(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviderCosts.aigConfigUpdate:required',
    { operation: 'aigConfigUpdate', path: '/accounts/{account_id}/ai-gateway/custom-providers/costs/{id}' },
    'aigConfigUpdate: only required params',
    async () => {
      const aiGatewayAccountProviderCost = await client.aiGatewayAccountProviderCosts.aigConfigUpdate(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
          cost_type: 'tokens',
          model_rule: 'equals',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviderCosts.aigConfigUpdate:all',
    { operation: 'aigConfigUpdate', path: '/accounts/{account_id}/ai-gateway/custom-providers/costs/{id}' },
    'aigConfigUpdate: required and optional params',
    async () => {
      const aiGatewayAccountProviderCost = await client.aiGatewayAccountProviderCosts.aigConfigUpdate(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
          cost_in: 0,
          cost_out: 0,
          cost_type: 'tokens',
          enable: false,
          model: '',
          model_rule: 'equals',
          token_pricing: {
            input_audio_tokens: 0,
            input_cache_creation_tokens: 0,
            input_cached_tokens: 0,
            input_image_count: 0,
            input_image_tokens: 0,
            input_text_tokens: 0,
            input_tokens: 0,
            input_video_tokens: 0,
            output_image_count: 0,
            output_reasoning_tokens: 0,
            output_tokens: 0,
            total_tokens: 0,
          },
        },
      );
    },
  );
});
