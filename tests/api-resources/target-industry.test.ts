// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource targetIndustry', () => {
  smokeCase(
    'targetIndustry.listListDataset:single',
    {
      operation: 'listListDataset',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/targetIndustries',
    },
    'listListDataset',
    async () => {
      const targetIndustry = await client.targetIndustry.listListDataset(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: 'accountId',
        },
      );
    },
  );
  smokeCase(
    'targetIndustry.listList:required',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/targetIndustries' },
    'listList: only required params',
    async () => {
      const targetIndustry = await client.targetIndustry.listList('accountId');
    },
  );
  smokeCase(
    'targetIndustry.listList:all',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/targetIndustries' },
    'listList: required and optional params',
    async () => {
      const targetIndustry = await client.targetIndustry.listList('accountId', {
        datasetIds: ['datasetId'],
      });
    },
  );
  smokeCase(
    'targetIndustry.listListComplete:single',
    {
      operation: 'listListComplete',
      path: '/accounts/{account_id}/cloudforce-one/events/targetIndustries/catalog',
    },
    'listListComplete',
    async () => {
      const targetIndustry = await client.targetIndustry.listListComplete('accountId');
    },
  );
});
