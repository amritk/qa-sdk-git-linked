// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource notificationWebhooks', () => {
  smokeCase(
    'notificationWebhooks.list:single',
    { operation: 'list', path: '/accounts/{account_id}/alerting/v3/destinations/webhooks' },
    'list',
    async () => {
      const response = await client.notificationWebhooks.list('accountId');
    },
  );
  smokeCase(
    'notificationWebhooks.createA:required',
    { operation: 'createA', path: '/accounts/{account_id}/alerting/v3/destinations/webhooks' },
    'createA: only required params',
    async () => {
      const response = await client.notificationWebhooks.createA('accountId', {
        name: {},
        url: {},
      });
    },
  );
  smokeCase(
    'notificationWebhooks.createA:all',
    { operation: 'createA', path: '/accounts/{account_id}/alerting/v3/destinations/webhooks' },
    'createA: required and optional params',
    async () => {
      const response = await client.notificationWebhooks.createA('accountId', {
        name: {},
        secret: {},
        url: {},
      });
    },
  );
  smokeCase(
    'notificationWebhooks.deleteA:single',
    { operation: 'deleteA', path: '/accounts/{account_id}/alerting/v3/destinations/webhooks/{webhook_id}' },
    'deleteA',
    async () => {
      const response = await client.notificationWebhooks.deleteA('webhookId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'notificationWebhooks.retrieveA:single',
    { operation: 'retrieveA', path: '/accounts/{account_id}/alerting/v3/destinations/webhooks/{webhook_id}' },
    'retrieveA',
    async () => {
      const response = await client.notificationWebhooks.retrieveA('webhookId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'notificationWebhooks.updateA:required',
    { operation: 'updateA', path: '/accounts/{account_id}/alerting/v3/destinations/webhooks/{webhook_id}' },
    'updateA: only required params',
    async () => {
      const response = await client.notificationWebhooks.updateA('webhookId', {
        account_id: {},
        name: {},
        url: {},
      });
    },
  );
  smokeCase(
    'notificationWebhooks.updateA:all',
    { operation: 'updateA', path: '/accounts/{account_id}/alerting/v3/destinations/webhooks/{webhook_id}' },
    'updateA: required and optional params',
    async () => {
      const response = await client.notificationWebhooks.updateA('webhookId', {
        account_id: {},
        name: {},
        secret: {},
        url: {},
      });
    },
  );
});
