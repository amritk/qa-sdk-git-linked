// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource event', () => {
  smokeCase(
    'event.listListGet:required',
    { operation: 'listListGet', path: '/accounts/{account_id}/cloudforce-one/events' },
    'listListGet: only required params',
    async () => {
      const event = await client.event.listListGet('accountId');
    },
  );
  smokeCase(
    'event.listListGet:all',
    { operation: 'listListGet', path: '/accounts/{account_id}/cloudforce-one/events' },
    'listListGet: required and optional params',
    async () => {
      const event = await client.event.listListGet('accountId', {
        cursor:
          'eyJ2ZXJzaW9uIjoxLCJwb3NpdGlvbiI6eyJkYXRlIjoiMjAyNC0wMS0xMlQxMDowMDowMFoiLCJ1dWlkIjoiYWJjMTIzIn19',
        search: [
          {
            field: 'attacker',
            op: 'equals',
            value: 'x',
          },
        ],
        page: 1,
        pageSize: 1,
        orderBy: 'orderBy',
        order: 'asc',
        datasetId: ['datasetId'],
        forceRefresh: true,
        format: 'json',
        cache: 'from-graph',
      });
    },
  );
  smokeCase(
    'event.listAggregate:required',
    { operation: 'listAggregate', path: '/accounts/{account_id}/cloudforce-one/events/aggregate' },
    'listAggregate: only required params',
    async () => {
      const event = await client.event.listAggregate('accountId', {
        aggregateBy: 'aggregateBy',
        limit: 100,
      });
    },
  );
  smokeCase(
    'event.listAggregate:all',
    { operation: 'listAggregate', path: '/accounts/{account_id}/cloudforce-one/events/aggregate' },
    'listAggregate: required and optional params',
    async () => {
      const event = await client.event.listAggregate('accountId', {
        aggregateBy: 'aggregateBy',
        datasetId: ['datasetId'],
        startDate: 'startDate',
        endDate: 'endDate',
        groupByDate: true,
        limit: 100,
      });
    },
  );
  smokeCase(
    'event.create:required',
    { operation: 'create', path: '/accounts/{account_id}/cloudforce-one/events/create' },
    'create: only required params',
    async () => {
      const event = await client.event.create('accountId', {
        category: 'Domain Resolution',
        date: '2022-04-01T00:00:00Z',
        event: 'An attacker registered the domain domain.com',
        raw: {
          data: {},
        },
        tlp: 'amber',
      });
    },
  );
  smokeCase(
    'event.create:all',
    { operation: 'create', path: '/accounts/{account_id}/cloudforce-one/events/create' },
    'create: required and optional params',
    async () => {
      const event = await client.event.create('accountId', {
        accountId: 123456,
        attacker: 'Flying Yeti',
        attackerCountry: 'CN',
        category: 'Domain Resolution',
        datasetId: 'durableObjectName',
        date: '2022-04-01T00:00:00Z',
        event: 'An attacker registered the domain domain.com',
        indicator: 'domain.com',
        indicatorType: 'domain',
        indicators: [
          {
            indicatorType: 'domain',
            value: 'malicious.com',
          },
        ],
        insight: 'This domain was likely registered for phishing purposes',
        raw: {
          data: {},
        },
        source: {
          resourceId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
          resourceType: 'article',
          system: 'threat-signals',
        },
        tags: ['malware'],
        targetCountry: 'US',
        targetIndustry: 'Agriculture',
        tlp: 'amber',
      });
    },
  );
  smokeCase(
    'event.postCreateBulk:required',
    { operation: 'postCreateBulk', path: '/accounts/{account_id}/cloudforce-one/events/create/bulk' },
    'postCreateBulk: only required params',
    async () => {
      const event = await client.event.postCreateBulk('accountId', {
        data: [
          {
            category: 'Domain Resolution',
            date: '2022-04-01T00:00:00Z',
            event: 'An attacker registered the domain domain.com',
            raw: {
              data: {},
            },
            tlp: 'amber',
          },
        ],
        datasetId: 'durableObjectName',
      });
    },
  );
  smokeCase(
    'event.postCreateBulk:all',
    { operation: 'postCreateBulk', path: '/accounts/{account_id}/cloudforce-one/events/create/bulk' },
    'postCreateBulk: required and optional params',
    async () => {
      const event = await client.event.postCreateBulk('accountId', {
        data: [
          {
            category: 'Domain Resolution',
            date: '2022-04-01T00:00:00Z',
            event: 'An attacker registered the domain domain.com',
            raw: {
              data: {},
            },
            tlp: 'amber',
          },
        ],
        datasetId: 'durableObjectName',
        includeCreatedEvents: false,
      });
    },
  );
  smokeCase(
    'event.postDosCreateBulkWithRelationships:single',
    {
      operation: 'postDosCreateBulkWithRelationships',
      path: '/accounts/{account_id}/cloudforce-one/events/create/bulk/relationships',
    },
    'postDosCreateBulkWithRelationships',
    async () => {
      const event = await client.event.postDosCreateBulkWithRelationships('accountId', {
        data: [
          {
            category: 'Domain Resolution',
            date: '2022-04-01T00:00:00Z',
            event: 'An attacker registered the domain domain.com',
            raw: {
              data: {},
            },
            tlp: 'amber',
          },
        ],
        datasetId: 'durableObjectName',
      });
    },
  );
  smokeCase(
    'event.postCopyToNewDs:required',
    {
      operation: 'postCopyToNewDs',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/copy',
    },
    'postCopyToNewDs: only required params',
    async () => {
      const event = await client.event.postCopyToNewDS('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        destDatasetId: '12345678-1234-1234-1234-1234567890ab',
        eventIds: ['7632a037-fdef-4899-9b12-148470aae772'],
      });
    },
  );
  smokeCase(
    'event.postCopyToNewDs:all',
    {
      operation: 'postCopyToNewDs',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/copy',
    },
    'postCopyToNewDs: required and optional params',
    async () => {
      const event = await client.event.postCopyToNewDS('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        keepRawData: true,
        destDatasetId: '12345678-1234-1234-1234-1234567890ab',
        eventIds: ['7632a037-fdef-4899-9b12-148470aae772'],
      });
    },
  );
  smokeCase(
    'event.retrieveRead:single',
    {
      operation: 'retrieveRead',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/events/{event_id}',
    },
    'retrieveRead',
    async () => {
      const event = await client.event.retrieveRead('eventId', {
        account_id: 'accountId',
        dataset_id: 'datasetId',
      });
    },
  );
  smokeCase(
    'event.postMoveToNewDs:required',
    {
      operation: 'postMoveToNewDs',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/move',
    },
    'postMoveToNewDs: only required params',
    async () => {
      const event = await client.event.postMoveToNewDS('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        destDatasetId: '12345678-1234-1234-1234-1234567890ab',
        eventIds: ['7632a037-fdef-4899-9b12-148470aae772'],
      });
    },
  );
  smokeCase(
    'event.postMoveToNewDs:all',
    {
      operation: 'postMoveToNewDs',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/move',
    },
    'postMoveToNewDs: required and optional params',
    async () => {
      const event = await client.event.postMoveToNewDS('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        keepRawData: true,
        destDatasetId: '12345678-1234-1234-1234-1234567890ab',
        eventIds: ['7632a037-fdef-4899-9b12-148470aae772'],
      });
    },
  );
  smokeCase(
    'event.deleteTagDelete:single',
    {
      operation: 'deleteTagDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/event_tag/{event_id}',
    },
    'deleteTagDelete',
    async () => {
      const event = await client.event.deleteTagDelete('eventId', {
        account_id: 'accountId',
        tags: ['malware'],
      });
    },
  );
  smokeCase(
    'event.create4:single',
    {
      operation: 'create4',
      path: '/accounts/{account_id}/cloudforce-one/events/event_tag/{event_id}/create',
    },
    'create4',
    async () => {
      const event = await client.event.create4('eventId', {
        account_id: 'accountId',
        tags: ['botnet'],
      });
    },
  );
  smokeCase(
    'event.postGraphQl:single',
    { operation: 'postGraphQl', path: '/accounts/{account_id}/cloudforce-one/events/graphql' },
    'postGraphQl',
    async () => {
      const event = await client.event.postGraphQl('accountId');
    },
  );
  smokeCase(
    'event.listQueryList:single',
    { operation: 'listQueryList', path: '/accounts/{account_id}/cloudforce-one/events/queries' },
    'listQueryList',
    async () => {
      const event = await client.event.listQueryList('accountId');
    },
  );
  smokeCase(
    'event.create2:required',
    { operation: 'create2', path: '/accounts/{account_id}/cloudforce-one/events/queries/create' },
    'create2: only required params',
    async () => {
      const event = await client.event.create2('accountId', {
        alert_enabled: false,
        alert_rollup_enabled: false,
        name: '',
        query_json: '',
        rule_enabled: false,
      });
    },
  );
  smokeCase(
    'event.create2:all',
    { operation: 'create2', path: '/accounts/{account_id}/cloudforce-one/events/queries/create' },
    'create2: required and optional params',
    async () => {
      const event = await client.event.create2('accountId', {
        alert_enabled: false,
        alert_rollup_enabled: false,
        name: '',
        query_json: '',
        rule_enabled: false,
        rule_scope: '',
      });
    },
  );
  smokeCase(
    'event.deleteQueryDelete:single',
    {
      operation: 'deleteQueryDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/queries/{query_id}',
    },
    'deleteQueryDelete',
    async () => {
      await client.event.deleteQueryDelete(1, {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'event.retrieveQueryRead:single',
    {
      operation: 'retrieveQueryRead',
      path: '/accounts/{account_id}/cloudforce-one/events/queries/{query_id}',
    },
    'retrieveQueryRead',
    async () => {
      const event = await client.event.retrieveQueryRead(1, {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'event.patchQueryUpdate:required',
    {
      operation: 'patchQueryUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/queries/{query_id}',
    },
    'patchQueryUpdate: only required params',
    async () => {
      const event = await client.event.patchQueryUpdate(1, {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'event.patchQueryUpdate:all',
    {
      operation: 'patchQueryUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/queries/{query_id}',
    },
    'patchQueryUpdate: required and optional params',
    async () => {
      const event = await client.event.patchQueryUpdate(1, {
        account_id: 'accountId',
        alert_enabled: false,
        alert_rollup_enabled: false,
        name: '',
        query_json: '',
        rule_enabled: false,
        rule_scope: '',
      });
    },
  );
  smokeCase(
    'event.postQueryUpdate:required',
    { operation: 'postQueryUpdate', path: '/accounts/{account_id}/cloudforce-one/events/queries/{query_id}' },
    'postQueryUpdate: only required params',
    async () => {
      const event = await client.event.postQueryUpdate(1, {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'event.postQueryUpdate:all',
    { operation: 'postQueryUpdate', path: '/accounts/{account_id}/cloudforce-one/events/queries/{query_id}' },
    'postQueryUpdate: required and optional params',
    async () => {
      const event = await client.event.postQueryUpdate(1, {
        account_id: 'accountId',
        alert_enabled: false,
        alert_rollup_enabled: false,
        name: '',
        query_json: '',
        rule_enabled: false,
        rule_scope: '',
      });
    },
  );
  smokeCase(
    'event.retrieveRawReadDs:single',
    {
      operation: 'retrieveRawReadDs',
      path: '/accounts/{account_id}/cloudforce-one/events/raw/{dataset_id}/{event_id}',
    },
    'retrieveRawReadDs',
    async () => {
      const event = await client.event.retrieveRawReadDS('eventId', {
        account_id: 'accountId',
        dataset_id: 'datasetId',
      });
    },
  );
  smokeCase(
    'event.deleteReferenceDelete:single',
    {
      operation: 'deleteReferenceDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/relate/{event_id}',
    },
    'deleteReferenceDelete',
    async () => {
      const event = await client.event.deleteReferenceDelete('eventId', {
        account_id: 'accountId',
        events: ['88888888-4444-4444-4444-121212121212'],
      });
    },
  );
  smokeCase(
    'event.create5:single',
    { operation: 'create5', path: '/accounts/{account_id}/cloudforce-one/events/relate/{event_id}/create' },
    'create5',
    async () => {
      const event = await client.event.create5('eventId', {
        account_id: 'accountId',
        events: ['88888888-4444-4444-4444-121212121212'],
      });
    },
  );
  smokeCase(
    'event.create3:single',
    { operation: 'create3', path: '/accounts/{account_id}/cloudforce-one/events/relationships/create' },
    'create3',
    async () => {
      const event = await client.event.create3('accountId', {
        childIds: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
        datasetId: '',
        parentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        relationshipType: 'related_to',
      });
    },
  );
  smokeCase(
    'event.patchUpdateBulk:single',
    { operation: 'patchUpdateBulk', path: '/accounts/{account_id}/cloudforce-one/events/update/bulk' },
    'patchUpdateBulk',
    async () => {
      const event = await client.event.patchUpdateBulk('accountId', {
        datasetId: '9b769969-a211-466c-8ac3-cb91266a066a',
        eventIds: ['uuid-1', 'uuid-2', 'uuid-3'],
        updates: {},
      });
    },
  );
  smokeCase(
    'event.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/cloudforce-one/events/{dataset_id}/delete' },
    'delete',
    async () => {
      const response = await client.event.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        eventIds: ['eventId'],
      });
    },
  );
  smokeCase(
    'event.retrieveReadDeprecated:single',
    { operation: 'retrieveReadDeprecated', path: '/accounts/{account_id}/cloudforce-one/events/{event_id}' },
    'retrieveReadDeprecated',
    async () => {
      const event = await client.event.retrieveReadDeprecated('eventId', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'event.patchUpdate:required',
    { operation: 'patchUpdate', path: '/accounts/{account_id}/cloudforce-one/events/{event_id}' },
    'patchUpdate: only required params',
    async () => {
      const event = await client.event.patchUpdate('eventId', {
        account_id: 'accountId',
        datasetId: '9b769969-a211-466c-8ac3-cb91266a066a',
      });
    },
  );
  smokeCase(
    'event.patchUpdate:all',
    { operation: 'patchUpdate', path: '/accounts/{account_id}/cloudforce-one/events/{event_id}' },
    'patchUpdate: required and optional params',
    async () => {
      const event = await client.event.patchUpdate('eventId', {
        account_id: 'accountId',
        attacker: 'Flying Yeti',
        attackerCountry: 'CN',
        category: 'Domain Resolution',
        createdAt: '2025-12-19T00:00:00Z',
        datasetId: '9b769969-a211-466c-8ac3-cb91266a066a',
        date: '2022-04-01T00:00:00Z',
        event: 'An attacker registered the domain domain.com',
        indicator: 'domain2.com',
        indicatorType: 'domain',
        insight: 'new insight',
        raw: {
          data: {},
          source: 'example.com',
          tlp: 'amber',
        },
        targetCountry: 'US',
        targetIndustry: 'Insurance',
        tlp: 'amber',
      });
    },
  );
  smokeCase(
    'event.postUpdate:required',
    { operation: 'postUpdate', path: '/accounts/{account_id}/cloudforce-one/events/{event_id}' },
    'postUpdate: only required params',
    async () => {
      const event = await client.event.postUpdate('eventId', {
        account_id: 'accountId',
        datasetId: '9b769969-a211-466c-8ac3-cb91266a066a',
      });
    },
  );
  smokeCase(
    'event.postUpdate:all',
    { operation: 'postUpdate', path: '/accounts/{account_id}/cloudforce-one/events/{event_id}' },
    'postUpdate: required and optional params',
    async () => {
      const event = await client.event.postUpdate('eventId', {
        account_id: 'accountId',
        attacker: 'Flying Yeti',
        attackerCountry: 'CN',
        category: 'Domain Resolution',
        createdAt: '2025-12-19T00:00:00Z',
        datasetId: '9b769969-a211-466c-8ac3-cb91266a066a',
        date: '2022-04-01T00:00:00Z',
        event: 'An attacker registered the domain domain.com',
        indicator: 'domain2.com',
        indicatorType: 'domain',
        insight: 'new insight',
        raw: {
          data: {},
          source: 'example.com',
          tlp: 'amber',
        },
        targetCountry: 'US',
        targetIndustry: 'Insurance',
        tlp: 'amber',
      });
    },
  );
  smokeCase(
    'event.retrieveRawRead:single',
    {
      operation: 'retrieveRawRead',
      path: '/accounts/{account_id}/cloudforce-one/events/{event_id}/raw/{raw_id}',
    },
    'retrieveRawRead',
    async () => {
      const event = await client.event.retrieveRawRead('rawId', {
        account_id: 'accountId',
        event_id: 'eventId',
      });
    },
  );
  smokeCase(
    'event.patchRawUpdate:required',
    {
      operation: 'patchRawUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/{event_id}/raw/{raw_id}',
    },
    'patchRawUpdate: only required params',
    async () => {
      const event = await client.event.patchRawUpdate('rawId', {
        account_id: 'accountId',
        event_id: 'eventId',
      });
    },
  );
  smokeCase(
    'event.patchRawUpdate:all',
    {
      operation: 'patchRawUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/{event_id}/raw/{raw_id}',
    },
    'patchRawUpdate: required and optional params',
    async () => {
      const event = await client.event.patchRawUpdate('rawId', {
        account_id: 'accountId',
        event_id: 'eventId',
        data: {},
        source: 'example.com',
        tlp: 'amber',
      });
    },
  );
  smokeCase(
    'event.postRawUpdate:required',
    {
      operation: 'postRawUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/{event_id}/raw/{raw_id}',
    },
    'postRawUpdate: only required params',
    async () => {
      const event = await client.event.postRawUpdate('rawId', {
        account_id: 'accountId',
        event_id: 'eventId',
      });
    },
  );
  smokeCase(
    'event.postRawUpdate:all',
    {
      operation: 'postRawUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/{event_id}/raw/{raw_id}',
    },
    'postRawUpdate: required and optional params',
    async () => {
      const event = await client.event.postRawUpdate('rawId', {
        account_id: 'accountId',
        event_id: 'eventId',
        data: {},
        source: 'example.com',
        tlp: 'amber',
      });
    },
  );
  smokeCase(
    'event.listRelationships:required',
    {
      operation: 'listRelationships',
      path: '/accounts/{account_id}/cloudforce-one/events/{event_id}/relationships',
    },
    'listRelationships: only required params',
    async () => {
      const event = await client.event.listRelationships('eventId', {
        account_id: 'accountId',
        direction: 'both',
        datasetId: 'datasetId',
        includeParent: true,
      });
    },
  );
  smokeCase(
    'event.listRelationships:all',
    {
      operation: 'listRelationships',
      path: '/accounts/{account_id}/cloudforce-one/events/{event_id}/relationships',
    },
    'listRelationships: required and optional params',
    async () => {
      const event = await client.event.listRelationships('eventId', {
        account_id: 'accountId',
        direction: 'both',
        maxDepth: 1,
        relationshipTypes: 'relationshipTypes',
        indicatorTypeIds: ['indicatorTypeId'],
        datasetId: 'datasetId',
        includeParent: true,
        page: 1,
        pageSize: 1,
      });
    },
  );
});
