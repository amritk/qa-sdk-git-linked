// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource builds', () => {
  smokeCase(
    'builds.listVersion:single',
    { operation: 'listVersion', path: '/accounts/{account_id}/builds/builds' },
    'listVersion',
    async () => {
      const build = await client.builds.listVersion('accountId', {
        version_ids: {},
      });
    },
  );
  smokeCase(
    'builds.listLatestScripts:single',
    { operation: 'listLatestScripts', path: '/accounts/{account_id}/builds/builds/latest' },
    'listLatestScripts',
    async () => {
      const build = await client.builds.listLatestScripts('accountId', {
        external_script_ids: {},
      });
    },
  );
  smokeCase(
    'builds.retrieve:single',
    { operation: 'retrieve', path: '/accounts/{account_id}/builds/builds/{build_uuid}' },
    'retrieve',
    async () => {
      const build = await client.builds.retrieve('buildUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'builds.cancelByUuid:single',
    { operation: 'cancelByUuid', path: '/accounts/{account_id}/builds/builds/{build_uuid}/cancel' },
    'cancelByUuid',
    async () => {
      const build = await client.builds.cancelByUUID('buildUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'builds.listLogs:required',
    { operation: 'listLogs', path: '/accounts/{account_id}/builds/builds/{build_uuid}/logs' },
    'listLogs: only required params',
    async () => {
      const build = await client.builds.listLogs('buildUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'builds.listLogs:all',
    { operation: 'listLogs', path: '/accounts/{account_id}/builds/builds/{build_uuid}/logs' },
    'listLogs: required and optional params',
    async () => {
      const build = await client.builds.listLogs('buildUuid', {
        account_id: 'accountId',
        cursor: {},
      });
    },
  );
});
