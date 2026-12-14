// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGatewayDynamicRoutes', () => {
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigList:required',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes' },
    'aigConfigList: only required params',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigList('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigList:all',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes' },
    'aigConfigList: required and optional params',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigList('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigPost:single',
    { operation: 'aigConfigPost', path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes' },
    'aigConfigPost',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigPost('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        elements: [
          {
            id: '',
            outputs: {
              next: {
                elementId: '',
              },
            },
            type: 'start',
          },
        ],
        name: '',
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigDelete:single',
    {
      operation: 'aigConfigDelete',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes/{id}',
    },
    'aigConfigDelete',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigDelete('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        gateway_id: '54442216',
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigGet:single',
    {
      operation: 'aigConfigGet',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes/{id}',
    },
    'aigConfigGet',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigGet('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        gateway_id: '54442216',
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigUpdate:single',
    {
      operation: 'aigConfigUpdate',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes/{id}',
    },
    'aigConfigUpdate',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigUpdate('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        gateway_id: '54442216',
        name: 'Route Name',
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigListDeployments:single',
    {
      operation: 'aigConfigListDeployments',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes/{id}/deployments',
    },
    'aigConfigListDeployments',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigListDeployments('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        gateway_id: '54442216',
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigPostDeployment:single',
    {
      operation: 'aigConfigPostDeployment',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes/{id}/deployments',
    },
    'aigConfigPostDeployment',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigPostDeployment('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        gateway_id: '54442216',
        version_id: '54442216',
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigListVersions:single',
    {
      operation: 'aigConfigListVersions',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes/{id}/versions',
    },
    'aigConfigListVersions',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigListVersions('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        gateway_id: '54442216',
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigPostVersion:single',
    {
      operation: 'aigConfigPostVersion',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes/{id}/versions',
    },
    'aigConfigPostVersion',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigPostVersion('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        gateway_id: '54442216',
        elements: [
          {
            id: '',
            outputs: {
              next: {
                elementId: '',
              },
            },
            type: 'start',
          },
        ],
      });
    },
  );
  smokeCase(
    'aiGatewayDynamicRoutes.aigConfigGetVersion:single',
    {
      operation: 'aigConfigGetVersion',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/routes/{id}/versions/{version_id}',
    },
    'aigConfigGetVersion',
    async () => {
      const aiGatewayDynamicRoute = await client.aiGatewayDynamicRoutes.aigConfigGetVersion('54442216', {
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
        gateway_id: '54442216',
        id: '54442216',
      });
    },
  );
});
