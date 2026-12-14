// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource tag', () => {
  smokeCase(
    'tag.listDatasetIndicatorsList:required',
    {
      operation: 'listDatasetIndicatorsList',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/tags/{tag_uuid}/indicators',
    },
    'listDatasetIndicatorsList: only required params',
    async () => {
      const tag = await client.tag.listDatasetIndicatorsList('tagUuid', {
        account_id: 'accountId',
        dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'tag.listDatasetIndicatorsList:all',
    {
      operation: 'listDatasetIndicatorsList',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/tags/{tag_uuid}/indicators',
    },
    'listDatasetIndicatorsList: required and optional params',
    async () => {
      const tag = await client.tag.listDatasetIndicatorsList('tagUuid', {
        account_id: 'accountId',
        dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        page: 1,
        pageSize: 1,
        indicatorType: 'indicatorType',
        relatedEvent: ['relatedEvent'],
        search: [
          {
            field: 'value',
            op: 'contains',
            value: 'malicious',
          },
        ],
      });
    },
  );
  smokeCase(
    'tag.listList:required',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/tags' },
    'listList: only required params',
    async () => {
      const tag = await client.tag.listList('accountId');
    },
  );
  smokeCase(
    'tag.listList:all',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/tags' },
    'listList: required and optional params',
    async () => {
      const tag = await client.tag.listList('accountId', {
        page: 1,
        pageSize: 1,
        search: 'search',
        categoryUuid: 'categoryUuid',
        filters: [
          {
            field: 'value',
            op: 'in',
          },
        ],
        cache: 'from-graph',
      });
    },
  );
  smokeCase(
    'tag.create:required',
    { operation: 'create', path: '/accounts/{account_id}/cloudforce-one/events/tags/create' },
    'create: only required params',
    async () => {
      const tag = await client.tag.create('accountId', {
        value: 'APT28',
      });
    },
  );
  smokeCase(
    'tag.create:all',
    { operation: 'create', path: '/accounts/{account_id}/cloudforce-one/events/tags/create' },
    'create: required and optional params',
    async () => {
      const tag = await client.tag.create('accountId', {
        activeDuration: '',
        actorCategory: '',
        aliasGroupNames: [''],
        aliasGroupNamesInternal: [''],
        aliases: [
          {
            value: 'Fancy Bear',
          },
        ],
        attributionOrganization: '',
        categoryUuid: '12345678-1234-1234-1234-1234567890ab',
        confidence: 8,
        dateOfDiscovery: '2024-01-15T00:00:00Z',
        description: 'A suspected state-sponsored group.',
        externalReferenceLinks: [''],
        externalReferences: [
          {
            url: 'https://example.com/report',
          },
        ],
        internalAliases: [
          {
            value: 'Fancy Bear',
          },
        ],
        internalDescription: '',
        lastSeen: '',
        motive: '',
        opsecLevel: '',
        originCountryISO: '',
        priority: 0,
        properties: {},
        sophisticationLevel: '',
        tlp: 'amber',
        value: 'APT28',
      });
    },
  );
  smokeCase(
    'tag.deleteDelete:single',
    { operation: 'deleteDelete', path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}' },
    'deleteDelete',
    async () => {
      const tag = await client.tag.deleteDelete('tagUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'tag.retrieveDetail:single',
    { operation: 'retrieveDetail', path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}' },
    'retrieveDetail',
    async () => {
      const tag = await client.tag.retrieveDetail('tagUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'tag.patchUpdate:required',
    { operation: 'patchUpdate', path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}' },
    'patchUpdate: only required params',
    async () => {
      const tag = await client.tag.patchUpdate('tagUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'tag.patchUpdate:all',
    { operation: 'patchUpdate', path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}' },
    'patchUpdate: required and optional params',
    async () => {
      const tag = await client.tag.patchUpdate('tagUuid', {
        account_id: 'accountId',
        activeDuration: '',
        actorCategory: '',
        aliasGroupNames: [''],
        aliasGroupNamesInternal: [''],
        aliases: [
          {
            value: 'Fancy Bear',
          },
        ],
        attributionOrganization: '',
        categoryUuid: '12345678-1234-1234-1234-1234567890ab',
        confidence: 8,
        dateOfDiscovery: '2024-01-15T00:00:00Z',
        description: '',
        externalReferenceLinks: [''],
        externalReferences: [
          {
            url: 'https://example.com/report',
          },
        ],
        internalAliases: [
          {
            value: 'Fancy Bear',
          },
        ],
        internalDescription: '',
        lastSeen: '',
        motive: '',
        opsecLevel: '',
        originCountryISO: '',
        priority: 0,
        properties: {},
        sophisticationLevel: '',
        tlp: 'amber',
        value: 'APT28',
      });
    },
  );
  smokeCase(
    'tag.listIndicatorsList:required',
    {
      operation: 'listIndicatorsList',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/indicators',
    },
    'listIndicatorsList: only required params',
    async () => {
      const tag = await client.tag.listIndicatorsList('tagUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'tag.listIndicatorsList:all',
    {
      operation: 'listIndicatorsList',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/indicators',
    },
    'listIndicatorsList: required and optional params',
    async () => {
      const tag = await client.tag.listIndicatorsList('tagUuid', {
        account_id: 'accountId',
        datasetIds: ['datasetId'],
        page: 1,
        pageSize: 1,
        indicatorType: 'indicatorType',
        relatedEvent: ['relatedEvent'],
        search: [
          {
            field: 'value',
            op: 'contains',
            value: 'malicious',
          },
        ],
      });
    },
  );
  smokeCase(
    'tag.listRelationshipsList:required',
    {
      operation: 'listRelationshipsList',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/relationships',
    },
    'listRelationshipsList: only required params',
    async () => {
      const tag = await client.tag.listRelationshipsList('tagUuid', {
        account_id: 'accountId',
        pageSize: 25,
      });
    },
  );
  smokeCase(
    'tag.listRelationshipsList:all',
    {
      operation: 'listRelationshipsList',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/relationships',
    },
    'listRelationshipsList: required and optional params',
    async () => {
      const tag = await client.tag.listRelationshipsList('tagUuid', {
        account_id: 'accountId',
        datasets: ['dataset'],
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
    'tag.postRelationshipCreate:required',
    {
      operation: 'postRelationshipCreate',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/relationships',
    },
    'postRelationshipCreate: only required params',
    async () => {
      const tag = await client.tag.postRelationshipCreate('tagUuid', {
        account_id: 'accountId',
        datasetId: 'x',
        targetId: 'x',
        targetType: 'event',
        type: 'attributed-to',
      });
    },
  );
  smokeCase(
    'tag.postRelationshipCreate:all',
    {
      operation: 'postRelationshipCreate',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/relationships',
    },
    'postRelationshipCreate: required and optional params',
    async () => {
      const tag = await client.tag.postRelationshipCreate('tagUuid', {
        account_id: 'accountId',
        confidence: 0,
        datasetId: 'x',
        metadata: {},
        targetId: 'x',
        targetType: 'event',
        type: 'attributed-to',
      });
    },
  );
  smokeCase(
    'tag.deleteRelationshipDelete:single',
    {
      operation: 'deleteRelationshipDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/relationships/{rel_uuid}',
    },
    'deleteRelationshipDelete',
    async () => {
      const tag = await client.tag.deleteRelationshipDelete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        tag_uuid: 'tagUuid',
        datasetId: 'datasetId',
      });
    },
  );
  smokeCase(
    'tag.patchRelationshipUpdate:required',
    {
      operation: 'patchRelationshipUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/relationships/{rel_uuid}',
    },
    'patchRelationshipUpdate: only required params',
    async () => {
      const tag = await client.tag.patchRelationshipUpdate('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        tag_uuid: 'tagUuid',
        datasetId: 'datasetId',
      });
    },
  );
  smokeCase(
    'tag.patchRelationshipUpdate:all',
    {
      operation: 'patchRelationshipUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/{tag_uuid}/relationships/{rel_uuid}',
    },
    'patchRelationshipUpdate: required and optional params',
    async () => {
      const tag = await client.tag.patchRelationshipUpdate('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        tag_uuid: 'tagUuid',
        datasetId: 'datasetId',
        confidence: 0,
        metadata: {},
        type: 'x',
      });
    },
  );
});
