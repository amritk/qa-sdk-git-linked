// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource priorityIntelligenceRequirementsPir', () => {
  smokeCase(
    'priorityIntelligenceRequirementsPir.cloudforceOneList:single',
    { operation: 'cloudforceOneList', path: '/accounts/{account_id}/cloudforce-one/requests/priority' },
    'cloudforceOneList',
    async () => {
      const priorityIntelligenceRequirementsPir =
        await client.priorityIntelligenceRequirementsPir.cloudforceOneList('accountId', {});
    },
  );
  smokeCase(
    'priorityIntelligenceRequirementsPir.cloudforceOneNew:single',
    { operation: 'cloudforceOneNew', path: '/accounts/{account_id}/cloudforce-one/requests/priority/new' },
    'cloudforceOneNew',
    async () => {
      const priorityIntelligenceRequirementsPir =
        await client.priorityIntelligenceRequirementsPir.cloudforceOneNew('accountId', {});
    },
  );
  smokeCase(
    'priorityIntelligenceRequirementsPir.cloudforceOneQuota:single',
    {
      operation: 'cloudforceOneQuota',
      path: '/accounts/{account_id}/cloudforce-one/requests/priority/quota',
    },
    'cloudforceOneQuota',
    async () => {
      const priorityIntelligenceRequirementsPir =
        await client.priorityIntelligenceRequirementsPir.cloudforceOneQuota('accountId');
    },
  );
  smokeCase(
    'priorityIntelligenceRequirementsPir.cloudforceOneDelete:single',
    {
      operation: 'cloudforceOneDelete',
      path: '/accounts/{account_id}/cloudforce-one/requests/priority/{priority_id}',
    },
    'cloudforceOneDelete',
    async () => {
      const response = await client.priorityIntelligenceRequirementsPir.cloudforceOneDelete('priorityId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'priorityIntelligenceRequirementsPir.cloudforceOneGet:single',
    {
      operation: 'cloudforceOneGet',
      path: '/accounts/{account_id}/cloudforce-one/requests/priority/{priority_id}',
    },
    'cloudforceOneGet',
    async () => {
      const priorityIntelligenceRequirementsPir =
        await client.priorityIntelligenceRequirementsPir.cloudforceOneGet('priorityId', {
          account_id: {},
        });
    },
  );
  smokeCase(
    'priorityIntelligenceRequirementsPir.cloudforceOneUpdate:single',
    {
      operation: 'cloudforceOneUpdate',
      path: '/accounts/{account_id}/cloudforce-one/requests/priority/{priority_id}',
    },
    'cloudforceOneUpdate',
    async () => {
      const priorityIntelligenceRequirementsPir =
        await client.priorityIntelligenceRequirementsPir.cloudforceOneUpdate('priorityId', {
          account_id: {},
          body: {},
        });
    },
  );
});
