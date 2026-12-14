// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource turnstile', () => {
  smokeCase(
    'turnstile.accountsWidgetsList:required',
    { operation: 'accountsWidgetsList', path: '/accounts/{account_id}/challenges/widgets' },
    'accountsWidgetsList: only required params',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetsList('accountId', {
        page: 1,
        per_page: 25,
      });
    },
  );
  smokeCase(
    'turnstile.accountsWidgetsList:all',
    { operation: 'accountsWidgetsList', path: '/accounts/{account_id}/challenges/widgets' },
    'accountsWidgetsList: required and optional params',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetsList('accountId', {
        page: 1,
        per_page: 25,
        order: 'id',
        direction: 'asc',
        filter: 'name:my-widget',
      });
    },
  );
  smokeCase(
    'turnstile.accountsWidgetCreate:required',
    { operation: 'accountsWidgetCreate', path: '/accounts/{account_id}/challenges/widgets' },
    'accountsWidgetCreate: only required params',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetCreate('accountId', {
        page: 1,
        per_page: 25,
        domains: {},
        mode: {},
        name: {},
      });
    },
  );
  smokeCase(
    'turnstile.accountsWidgetCreate:all',
    { operation: 'accountsWidgetCreate', path: '/accounts/{account_id}/challenges/widgets' },
    'accountsWidgetCreate: required and optional params',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetCreate('accountId', {
        page: 1,
        per_page: 25,
        order: 'id',
        direction: 'asc',
        filter: 'name:my-widget',
        bot_fight_mode: {},
        clearance_level: {},
        domains: {},
        ephemeral_id: {},
        mode: {},
        name: {},
        offlabel: {},
        region: {},
      });
    },
  );
  smokeCase(
    'turnstile.accountsWidgetDelete:single',
    { operation: 'accountsWidgetDelete', path: '/accounts/{account_id}/challenges/widgets/{sitekey}' },
    'accountsWidgetDelete',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetDelete('sitekey', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'turnstile.accountsWidgetGet:single',
    { operation: 'accountsWidgetGet', path: '/accounts/{account_id}/challenges/widgets/{sitekey}' },
    'accountsWidgetGet',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetGet('sitekey', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'turnstile.accountsWidgetUpdate:required',
    { operation: 'accountsWidgetUpdate', path: '/accounts/{account_id}/challenges/widgets/{sitekey}' },
    'accountsWidgetUpdate: only required params',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetUpdate('sitekey', {
        account_id: {},
        domains: {},
        mode: {},
        name: {},
      });
    },
  );
  smokeCase(
    'turnstile.accountsWidgetUpdate:all',
    { operation: 'accountsWidgetUpdate', path: '/accounts/{account_id}/challenges/widgets/{sitekey}' },
    'accountsWidgetUpdate: required and optional params',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetUpdate('sitekey', {
        account_id: {},
        bot_fight_mode: {},
        clearance_level: {},
        domains: {},
        ephemeral_id: {},
        mode: {},
        name: {},
        offlabel: {},
        region: {},
      });
    },
  );
  smokeCase(
    'turnstile.accountsWidgetRotateSecret:required',
    {
      operation: 'accountsWidgetRotateSecret',
      path: '/accounts/{account_id}/challenges/widgets/{sitekey}/rotate_secret',
    },
    'accountsWidgetRotateSecret: only required params',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetRotateSecret('sitekey', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'turnstile.accountsWidgetRotateSecret:all',
    {
      operation: 'accountsWidgetRotateSecret',
      path: '/accounts/{account_id}/challenges/widgets/{sitekey}/rotate_secret',
    },
    'accountsWidgetRotateSecret: required and optional params',
    async () => {
      const turnstile = await client.turnstile.accountsWidgetRotateSecret('sitekey', {
        account_id: {},
        invalidate_immediately: {},
      });
    },
  );
});
