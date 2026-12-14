// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource indicator', () => {
  smokeCase(
    'indicator.listListLegacy:required',
    {
      operation: 'listListLegacy',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators',
    },
    'listListLegacy: only required params',
    async () => {
      const indicator = await client.indicator.listListLegacy('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'indicator.listListLegacy:all',
    {
      operation: 'listListLegacy',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators',
    },
    'listListLegacy: required and optional params',
    async () => {
      const indicator = await client.indicator.listListLegacy('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        page: 1,
        pageSize: 1,
        name: 'name',
        indicatorType: 'indicatorType',
        relatedEvent: ['relatedEvent'],
      });
    },
  );
  smokeCase(
    'indicator.postCreateBulk:required',
    {
      operation: 'postCreateBulk',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/bulk',
    },
    'postCreateBulk: only required params',
    async () => {
      const response = await client.indicator.postCreateBulk('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        indicators: [
          {
            indicatorType: 'domain',
            value: 'malicious-domain.com',
          },
        ],
      });
    },
  );
  smokeCase(
    'indicator.postCreateBulk:all',
    {
      operation: 'postCreateBulk',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/bulk',
    },
    'postCreateBulk: required and optional params',
    async () => {
      const response = await client.indicator.postCreateBulk('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        autoCreateType: false,
        indicators: [
          {
            indicatorType: 'domain',
            value: 'malicious-domain.com',
          },
        ],
      });
    },
  );
  smokeCase(
    'indicator.create:required',
    {
      operation: 'create',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/create',
    },
    'create: only required params',
    async () => {
      const indicator = await client.indicator.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        indicatorType: 'domain',
        value: 'malicious-domain.com',
      });
    },
  );
  smokeCase(
    'indicator.create:all',
    {
      operation: 'create',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/create',
    },
    'create: required and optional params',
    async () => {
      const indicator = await client.indicator.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        autoCreateType: false,
        indicatorType: 'domain',
        relatedEvents: [
          {
            datasetId: 'dataset-uuid-123',
            eventId: 'event-uuid-456',
          },
        ],
        tags: [''],
        tlp: 'AMBER',
        value: 'malicious-domain.com',
      });
    },
  );
  smokeCase(
    'indicator.listTagsList:single',
    {
      operation: 'listTagsList',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/tags',
    },
    'listTagsList',
    async () => {
      const indicator = await client.indicator.listTagsList('datasetId', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'indicator.deleteDelete:single',
    {
      operation: 'deleteDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}',
    },
    'deleteDelete',
    async () => {
      const indicator = await client.indicator.deleteDelete('indicatorId', {
        account_id: 'accountId',
        dataset_id: 'datasetId',
      });
    },
  );
  smokeCase(
    'indicator.retrieveRead:single',
    {
      operation: 'retrieveRead',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}',
    },
    'retrieveRead',
    async () => {
      const indicator = await client.indicator.retrieveRead('indicatorId', {
        account_id: 'accountId',
        dataset_id: 'datasetId',
      });
    },
  );
  smokeCase(
    'indicator.patchUpdate:required',
    {
      operation: 'patchUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}',
    },
    'patchUpdate: only required params',
    async () => {
      const indicator = await client.indicator.patchUpdate('indicatorId', {
        account_id: 'accountId',
        dataset_id: 'datasetId',
      });
    },
  );
  smokeCase(
    'indicator.patchUpdate:all',
    {
      operation: 'patchUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}',
    },
    'patchUpdate: required and optional params',
    async () => {
      const indicator = await client.indicator.patchUpdate('indicatorId', {
        account_id: 'accountId',
        dataset_id: 'datasetId',
        indicatorType: 'domain',
        relatedEvents: [
          {
            datasetId: 'dataset-uuid-123',
            eventId: 'event-uuid-456',
          },
        ],
        tags: [''],
        tlp: 'RED',
        value: 'updated-domain.com',
      });
    },
  );
  smokeCase(
    'indicator.listRelationshipsList:required',
    {
      operation: 'listRelationshipsList',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}/relationships',
    },
    'listRelationshipsList: only required params',
    async () => {
      const indicator = await client.indicator.listRelationshipsList('indicatorId', {
        account_id: 'accountId',
        dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        pageSize: 25,
      });
    },
  );
  smokeCase(
    'indicator.listRelationshipsList:all',
    {
      operation: 'listRelationshipsList',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}/relationships',
    },
    'listRelationshipsList: required and optional params',
    async () => {
      const indicator = await client.indicator.listRelationshipsList('indicatorId', {
        account_id: 'accountId',
        dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        search: [
          {
            field: '',
            op: 'equals',
          },
        ],
        expand: ['expand'],
        cursor: 'cursor',
        pageSize: 25,
      });
    },
  );
  smokeCase(
    'indicator.postRelationshipCreate:required',
    {
      operation: 'postRelationshipCreate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}/relationships',
    },
    'postRelationshipCreate: only required params',
    async () => {
      const indicator = await client.indicator.postRelationshipCreate('indicatorId', {
        account_id: 'accountId',
        dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        targetId: 'x',
        targetType: 'event',
        type: 'related-to',
      });
    },
  );
  smokeCase(
    'indicator.postRelationshipCreate:all',
    {
      operation: 'postRelationshipCreate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}/relationships',
    },
    'postRelationshipCreate: required and optional params',
    async () => {
      const indicator = await client.indicator.postRelationshipCreate('indicatorId', {
        account_id: 'accountId',
        dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        confidence: 0,
        metadata: {},
        targetId: 'x',
        targetType: 'event',
        type: 'related-to',
      });
    },
  );
  smokeCase(
    'indicator.deleteRelationshipDelete:single',
    {
      operation: 'deleteRelationshipDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}/relationships/{rel_uuid}',
    },
    'deleteRelationshipDelete',
    async () => {
      const indicator = await client.indicator.deleteRelationshipDelete(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: 'accountId',
          dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          indicator_id: 'indicatorId',
        },
      );
    },
  );
  smokeCase(
    'indicator.patchRelationshipUpdate:required',
    {
      operation: 'patchRelationshipUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}/relationships/{rel_uuid}',
    },
    'patchRelationshipUpdate: only required params',
    async () => {
      const indicator = await client.indicator.patchRelationshipUpdate(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: 'accountId',
          dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          indicator_id: 'indicatorId',
        },
      );
    },
  );
  smokeCase(
    'indicator.patchRelationshipUpdate:all',
    {
      operation: 'patchRelationshipUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/indicators/{indicator_id}/relationships/{rel_uuid}',
    },
    'patchRelationshipUpdate: required and optional params',
    async () => {
      const indicator = await client.indicator.patchRelationshipUpdate(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: 'accountId',
          dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          indicator_id: 'indicatorId',
          confidence: 0,
          metadata: {},
          type: 'x',
        },
      );
    },
  );
  smokeCase(
    'indicator.listList:required',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/indicators' },
    'listList: only required params',
    async () => {
      const indicator = await client.indicator.listList('accountId');
    },
  );
  smokeCase(
    'indicator.listList:all',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/indicators' },
    'listList: required and optional params',
    async () => {
      const indicator = await client.indicator.listList('accountId', {
        datasetIds: ['datasetId'],
        page: 1,
        pageSize: 1,
        search: [
          {
            field: 'value',
            op: 'contains',
            value: 'malicious',
          },
        ],
        name: 'name',
        indicatorType: 'indicatorType',
        relatedEvents: ['relatedEvent'],
        tags: ['tag'],
        tagSearch: [
          {
            field: 'originCountryISO',
            op: 'in',
          },
        ],
        createdAfter: '2024-01-01T00:00:00.000Z',
        createdBefore: '2024-01-01T00:00:00.000Z',
        relatedEventsLimit: 2,
        includeTags: true,
        includeTotalCount: true,
        format: 'json',
        cache: 'from-graph',
        cursor: 'cursor',
      });
    },
  );
  smokeCase(
    'indicator.listAggregate:required',
    { operation: 'listAggregate', path: '/accounts/{account_id}/cloudforce-one/events/indicators/aggregate' },
    'listAggregate: only required params',
    async () => {
      const indicator = await client.indicator.listAggregate('accountId', {
        aggregateBy: 'aggregateBy',
        measure: 'indicators',
        limit: 10,
      });
    },
  );
  smokeCase(
    'indicator.listAggregate:all',
    { operation: 'listAggregate', path: '/accounts/{account_id}/cloudforce-one/events/indicators/aggregate' },
    'listAggregate: required and optional params',
    async () => {
      const indicator = await client.indicator.listAggregate('accountId', {
        aggregateBy: 'aggregateBy',
        measure: 'indicators',
        tagUuid: 'tagUuid',
        datasetIds: ['datasetId'],
        createdAfter: '2024-01-01T00:00:00.000Z',
        createdBefore: '2024-01-01T00:00:00.000Z',
        eventDateAfter: 'eventDateAfter',
        eventDateBefore: 'eventDateBefore',
        limit: 10,
      });
    },
  );
});
