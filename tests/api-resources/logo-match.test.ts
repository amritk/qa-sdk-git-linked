// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource logoMatch', () => {
  smokeCase(
    'logoMatch.listAccountsAccountBrandProtectionMatches:required',
    {
      operation: 'listAccountsAccountBrandProtectionMatches',
      path: '/accounts/{account_id}/brand-protection/logo-matches',
    },
    'listAccountsAccountBrandProtectionMatches: only required params',
    async () => {
      const response = await client.logoMatch.listAccountsAccountBrandProtectionMatches('accountId');
    },
  );
  smokeCase(
    'logoMatch.listAccountsAccountBrandProtectionMatches:all',
    {
      operation: 'listAccountsAccountBrandProtectionMatches',
      path: '/accounts/{account_id}/brand-protection/logo-matches',
    },
    'listAccountsAccountBrandProtectionMatches: required and optional params',
    async () => {
      const response = await client.logoMatch.listAccountsAccountBrandProtectionMatches('accountId', {
        logo_id: ['logoId'],
        offset: 'offset',
        limit: 'limit',
      });
    },
  );
  smokeCase(
    'logoMatch.listAccountsAccountBrandProtectionMatchesDownload:required',
    {
      operation: 'listAccountsAccountBrandProtectionMatchesDownload',
      path: '/accounts/{account_id}/brand-protection/logo-matches/download',
    },
    'listAccountsAccountBrandProtectionMatchesDownload: only required params',
    async () => {
      const response = await client.logoMatch.listAccountsAccountBrandProtectionMatchesDownload('accountId');
    },
  );
  smokeCase(
    'logoMatch.listAccountsAccountBrandProtectionMatchesDownload:all',
    {
      operation: 'listAccountsAccountBrandProtectionMatchesDownload',
      path: '/accounts/{account_id}/brand-protection/logo-matches/download',
    },
    'listAccountsAccountBrandProtectionMatchesDownload: required and optional params',
    async () => {
      const response = await client.logoMatch.listAccountsAccountBrandProtectionMatchesDownload('accountId', {
        logo_id: ['logoId'],
        offset: 'offset',
        limit: 'limit',
      });
    },
  );
  smokeCase(
    'logoMatch.listAccountsAccountBrandProtection:single',
    {
      operation: 'listAccountsAccountBrandProtection',
      path: '/accounts/{account_id}/brand-protection/logos',
    },
    'listAccountsAccountBrandProtection',
    async () => {
      await client.logoMatch.listAccountsAccountBrandProtection('accountId');
    },
  );
  smokeCase(
    'logoMatch.postAccountsAccountIdBrandProtection:required',
    {
      operation: 'postAccountsAccountIdBrandProtection',
      path: '/accounts/{account_id}/brand-protection/logos',
    },
    'postAccountsAccountIdBrandProtection: only required params',
    async () => {
      const response = await client.logoMatch.postAccountsAccountIDBrandProtection('accountId', {
        body: {},
      });
    },
  );
  smokeCase(
    'logoMatch.postAccountsAccountIdBrandProtection:all',
    {
      operation: 'postAccountsAccountIdBrandProtection',
      path: '/accounts/{account_id}/brand-protection/logos',
    },
    'postAccountsAccountIdBrandProtection: required and optional params',
    async () => {
      const response = await client.logoMatch.postAccountsAccountIDBrandProtection('accountId', {
        tag: 'tag',
        match_type: 'matchType',
        threshold: 1,
        body: {},
      });
    },
  );
  smokeCase(
    'logoMatch.deleteAccountsAccountIdBrandProtectionId:single',
    {
      operation: 'deleteAccountsAccountIdBrandProtectionId',
      path: '/accounts/{account_id}/brand-protection/logos/{logo_id}',
    },
    'deleteAccountsAccountIdBrandProtectionId',
    async () => {
      await client.logoMatch.deleteAccountsAccountIDBrandProtectionID('logoId', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'logoMatch.retrieveAccountsAccountBrandProtection:single',
    {
      operation: 'retrieveAccountsAccountBrandProtection',
      path: '/accounts/{account_id}/brand-protection/logos/{logo_id}',
    },
    'retrieveAccountsAccountBrandProtection',
    async () => {
      await client.logoMatch.retrieveAccountsAccountBrandProtection('logoId', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'logoMatch.postAccountsAccountIdBrandProtectionScan:single',
    {
      operation: 'postAccountsAccountIdBrandProtectionScan',
      path: '/accounts/{account_id}/brand-protection/scan-logo',
    },
    'postAccountsAccountIdBrandProtectionScan',
    async () => {
      await client.logoMatch.postAccountsAccountIDBrandProtectionScan('accountId');
    },
  );
  smokeCase(
    'logoMatch.postAccountsAccountIdBrandProtectionScanPage:single',
    {
      operation: 'postAccountsAccountIdBrandProtectionScanPage',
      path: '/accounts/{account_id}/brand-protection/scan-page',
    },
    'postAccountsAccountIdBrandProtectionScanPage',
    async () => {
      await client.logoMatch.postAccountsAccountIDBrandProtectionScanPage('accountId');
    },
  );
});
