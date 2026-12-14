// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource domainSearch', () => {
  smokeCase(
    'domainSearch.listAccountsAccountBrandProtectionMatches:required',
    {
      operation: 'listAccountsAccountBrandProtectionMatches',
      path: '/accounts/{account_id}/brand-protection/matches',
    },
    'listAccountsAccountBrandProtectionMatches: only required params',
    async () => {
      const response = await client.domainSearch.listAccountsAccountBrandProtectionMatches('accountId');
    },
  );
  smokeCase(
    'domainSearch.listAccountsAccountBrandProtectionMatches:all',
    {
      operation: 'listAccountsAccountBrandProtectionMatches',
      path: '/accounts/{account_id}/brand-protection/matches',
    },
    'listAccountsAccountBrandProtectionMatches: required and optional params',
    async () => {
      const response = await client.domainSearch.listAccountsAccountBrandProtectionMatches('accountId', {
        id: 'id',
        offset: 1,
        limit: 1,
        include_domain_id: true,
        include_dismissed: true,
      });
    },
  );
  smokeCase(
    'domainSearch.listAccountsAccountBrandProtectionMatchesDownload:required',
    {
      operation: 'listAccountsAccountBrandProtectionMatchesDownload',
      path: '/accounts/{account_id}/brand-protection/matches/download',
    },
    'listAccountsAccountBrandProtectionMatchesDownload: only required params',
    async () => {
      const response =
        await client.domainSearch.listAccountsAccountBrandProtectionMatchesDownload('accountId');
    },
  );
  smokeCase(
    'domainSearch.listAccountsAccountBrandProtectionMatchesDownload:all',
    {
      operation: 'listAccountsAccountBrandProtectionMatchesDownload',
      path: '/accounts/{account_id}/brand-protection/matches/download',
    },
    'listAccountsAccountBrandProtectionMatchesDownload: required and optional params',
    async () => {
      const response = await client.domainSearch.listAccountsAccountBrandProtectionMatchesDownload(
        'accountId',
        {
          id: 'id',
          offset: 1,
          limit: 1,
          include_domain_id: true,
          include_dismissed: true,
        },
      );
    },
  );
  smokeCase(
    'domainSearch.deleteAccountsAccountIdBrandProtectionQueries:required',
    {
      operation: 'deleteAccountsAccountIdBrandProtectionQueries',
      path: '/accounts/{account_id}/brand-protection/queries',
    },
    'deleteAccountsAccountIdBrandProtectionQueries: only required params',
    async () => {
      await client.domainSearch.deleteAccountsAccountIDBrandProtectionQueries('accountId');
    },
  );
  smokeCase(
    'domainSearch.deleteAccountsAccountIdBrandProtectionQueries:all',
    {
      operation: 'deleteAccountsAccountIdBrandProtectionQueries',
      path: '/accounts/{account_id}/brand-protection/queries',
    },
    'deleteAccountsAccountIdBrandProtectionQueries: required and optional params',
    async () => {
      await client.domainSearch.deleteAccountsAccountIDBrandProtectionQueries('accountId', {
        id: 'id',
        tag: 'tag',
        scan: true,
      });
    },
  );
  smokeCase(
    'domainSearch.listAccountsAccountBrandProtectionQueries:single',
    {
      operation: 'listAccountsAccountBrandProtectionQueries',
      path: '/accounts/{account_id}/brand-protection/queries',
    },
    'listAccountsAccountBrandProtectionQueries',
    async () => {
      await client.domainSearch.listAccountsAccountBrandProtectionQueries('accountId');
    },
  );
  smokeCase(
    'domainSearch.patchAccountsAccountIdBrandProtectionQueries:required',
    {
      operation: 'patchAccountsAccountIdBrandProtectionQueries',
      path: '/accounts/{account_id}/brand-protection/queries',
    },
    'patchAccountsAccountIdBrandProtectionQueries: only required params',
    async () => {
      await client.domainSearch.patchAccountsAccountIDBrandProtectionQueries('accountId', {});
    },
  );
  smokeCase(
    'domainSearch.patchAccountsAccountIdBrandProtectionQueries:all',
    {
      operation: 'patchAccountsAccountIdBrandProtectionQueries',
      path: '/accounts/{account_id}/brand-protection/queries',
    },
    'patchAccountsAccountIdBrandProtectionQueries: required and optional params',
    async () => {
      await client.domainSearch.patchAccountsAccountIDBrandProtectionQueries('accountId', {
        id: 0,
        scan: false,
        string_matches: [
          {
            pattern: '',
          },
        ],
        tag: '',
      });
    },
  );
  smokeCase(
    'domainSearch.postAccountsAccountIdBrandProtectionQueries:required',
    {
      operation: 'postAccountsAccountIdBrandProtectionQueries',
      path: '/accounts/{account_id}/brand-protection/queries',
    },
    'postAccountsAccountIdBrandProtectionQueries: only required params',
    async () => {
      await client.domainSearch.postAccountsAccountIDBrandProtectionQueries('accountId', {
        body: {},
      });
    },
  );
  smokeCase(
    'domainSearch.postAccountsAccountIdBrandProtectionQueries:all',
    {
      operation: 'postAccountsAccountIdBrandProtectionQueries',
      path: '/accounts/{account_id}/brand-protection/queries',
    },
    'postAccountsAccountIdBrandProtectionQueries: required and optional params',
    async () => {
      await client.domainSearch.postAccountsAccountIDBrandProtectionQueries('accountId', {
        id: 'id',
        tag: 'tag',
        scan: true,
        body: {},
      });
    },
  );
  smokeCase(
    'domainSearch.postAccountsAccountIdBrandProtectionQueriesBulk:single',
    {
      operation: 'postAccountsAccountIdBrandProtectionQueriesBulk',
      path: '/accounts/{account_id}/brand-protection/queries/bulk',
    },
    'postAccountsAccountIdBrandProtectionQueriesBulk',
    async () => {
      await client.domainSearch.postAccountsAccountIDBrandProtectionQueriesBulk('accountId', {});
    },
  );
  smokeCase(
    'domainSearch.postAccountsAccountIdBrandProtectionQueriesQueryIdMatchesIdDismiss:single',
    {
      operation: 'postAccountsAccountIdBrandProtectionQueriesQueryIdMatchesIdDismiss',
      path: '/accounts/{account_id}/brand-protection/queries/{query_id}/matches/{domain_id}/dismiss',
    },
    'postAccountsAccountIdBrandProtectionQueriesQueryIdMatchesIdDismiss',
    async () => {
      await client.domainSearch.postAccountsAccountIDBrandProtectionQueriesQueryIDMatchesIDDismiss(1, {
        account_id: 'accountId',
        query_id: 1,
      });
    },
  );
  smokeCase(
    'domainSearch.postAccountsAccountIdBrandProtectionQueriesQueryIdMatchesIdUndismiss:single',
    {
      operation: 'postAccountsAccountIdBrandProtectionQueriesQueryIdMatchesIdUndismiss',
      path: '/accounts/{account_id}/brand-protection/queries/{query_id}/matches/{domain_id}/undismiss',
    },
    'postAccountsAccountIdBrandProtectionQueriesQueryIdMatchesIdUndismiss',
    async () => {
      await client.domainSearch.postAccountsAccountIDBrandProtectionQueriesQueryIDMatchesIDUndismiss(1, {
        account_id: 'accountId',
        query_id: 1,
      });
    },
  );
  smokeCase(
    'domainSearch.search:single',
    { operation: 'search', path: '/accounts/{account_id}/brand-protection/search' },
    'search',
    async () => {
      await client.domainSearch.search('accountId');
    },
  );
  smokeCase(
    'domainSearch.listAccountsAccountBrandProtectionTotalQueries:single',
    {
      operation: 'listAccountsAccountBrandProtectionTotalQueries',
      path: '/accounts/{account_id}/brand-protection/total-queries',
    },
    'listAccountsAccountBrandProtectionTotalQueries',
    async () => {
      await client.domainSearch.listAccountsAccountBrandProtectionTotalQueries('accountId');
    },
  );
});
