// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessBookmarkApplicationsDeprecated', () => {
  smokeCase(
    'accessBookmarkApplicationsDeprecated.list:single',
    { operation: 'list', path: '/accounts/{account_id}/access/bookmarks' },
    'list',
    async () => {
      const response = await client.accessBookmarkApplicationsDeprecated.list('accountId');
    },
  );
  smokeCase(
    'accessBookmarkApplicationsDeprecated.deleteA:single',
    { operation: 'deleteA', path: '/accounts/{account_id}/access/bookmarks/{bookmark_id}' },
    'deleteA',
    async () => {
      const response = await client.accessBookmarkApplicationsDeprecated.deleteA('bookmarkId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessBookmarkApplicationsDeprecated.retrieveA:single',
    { operation: 'retrieveA', path: '/accounts/{account_id}/access/bookmarks/{bookmark_id}' },
    'retrieveA',
    async () => {
      const response = await client.accessBookmarkApplicationsDeprecated.retrieveA('bookmarkId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessBookmarkApplicationsDeprecated.createA:single',
    { operation: 'createA', path: '/accounts/{account_id}/access/bookmarks/{bookmark_id}' },
    'createA',
    async () => {
      const response = await client.accessBookmarkApplicationsDeprecated.createA('bookmarkId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessBookmarkApplicationsDeprecated.updateA:single',
    { operation: 'updateA', path: '/accounts/{account_id}/access/bookmarks/{bookmark_id}' },
    'updateA',
    async () => {
      const response = await client.accessBookmarkApplicationsDeprecated.updateA('bookmarkId', {
        account_id: {},
      });
    },
  );
});
