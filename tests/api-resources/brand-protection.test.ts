// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource brandProtection', () => {
  smokeCase(
    'brandProtection.listAccountsAccountAlerts:single',
    { operation: 'listAccountsAccountAlerts', path: '/accounts/{account_id}/brand-protection/alerts' },
    'listAccountsAccountAlerts',
    async () => {
      await client.brandProtection.listAccountsAccountAlerts('accountId');
    },
  );
  smokeCase(
    'brandProtection.patchAccountsAccountIdAlerts:single',
    { operation: 'patchAccountsAccountIdAlerts', path: '/accounts/{account_id}/brand-protection/alerts' },
    'patchAccountsAccountIdAlerts',
    async () => {
      await client.brandProtection.patchAccountsAccountIDAlerts('accountId');
    },
  );
  smokeCase(
    'brandProtection.patchAccountsAccountIdAlertsClear:single',
    {
      operation: 'patchAccountsAccountIdAlertsClear',
      path: '/accounts/{account_id}/brand-protection/alerts/clear',
    },
    'patchAccountsAccountIdAlertsClear',
    async () => {
      await client.brandProtection.patchAccountsAccountIDAlertsClear('accountId');
    },
  );
  smokeCase(
    'brandProtection.patchAccountsAccountIdAlertsRefute:single',
    {
      operation: 'patchAccountsAccountIdAlertsRefute',
      path: '/accounts/{account_id}/brand-protection/alerts/refute',
    },
    'patchAccountsAccountIdAlertsRefute',
    async () => {
      await client.brandProtection.patchAccountsAccountIDAlertsRefute('accountId');
    },
  );
  smokeCase(
    'brandProtection.patchAccountsAccountIdAlertsVerify:single',
    {
      operation: 'patchAccountsAccountIdAlertsVerify',
      path: '/accounts/{account_id}/brand-protection/alerts/verify',
    },
    'patchAccountsAccountIdAlertsVerify',
    async () => {
      await client.brandProtection.patchAccountsAccountIDAlertsVerify('accountId');
    },
  );
  smokeCase(
    'brandProtection.deleteAccountsAccountId:single',
    { operation: 'deleteAccountsAccountId', path: '/accounts/{account_id}/brand-protection/brands' },
    'deleteAccountsAccountId',
    async () => {
      await client.brandProtection.deleteAccountsAccountID('accountId');
    },
  );
  smokeCase(
    'brandProtection.listAccountsAccount:single',
    { operation: 'listAccountsAccount', path: '/accounts/{account_id}/brand-protection/brands' },
    'listAccountsAccount',
    async () => {
      await client.brandProtection.listAccountsAccount('accountId');
    },
  );
  smokeCase(
    'brandProtection.postAccountsAccountId:single',
    { operation: 'postAccountsAccountId', path: '/accounts/{account_id}/brand-protection/brands' },
    'postAccountsAccountId',
    async () => {
      await client.brandProtection.postAccountsAccountID('accountId');
    },
  );
  smokeCase(
    'brandProtection.deleteAccountsAccountIdPatterns:single',
    {
      operation: 'deleteAccountsAccountIdPatterns',
      path: '/accounts/{account_id}/brand-protection/brands/patterns',
    },
    'deleteAccountsAccountIdPatterns',
    async () => {
      await client.brandProtection.deleteAccountsAccountIDPatterns('accountId');
    },
  );
  smokeCase(
    'brandProtection.listAccountsAccountPatterns:single',
    {
      operation: 'listAccountsAccountPatterns',
      path: '/accounts/{account_id}/brand-protection/brands/patterns',
    },
    'listAccountsAccountPatterns',
    async () => {
      await client.brandProtection.listAccountsAccountPatterns('accountId');
    },
  );
  smokeCase(
    'brandProtection.postAccountsAccountIdPatterns:single',
    {
      operation: 'postAccountsAccountIdPatterns',
      path: '/accounts/{account_id}/brand-protection/brands/patterns',
    },
    'postAccountsAccountIdPatterns',
    async () => {
      await client.brandProtection.postAccountsAccountIDPatterns('accountId');
    },
  );
  smokeCase(
    'brandProtection.patchAccountsAccountIdClear:single',
    { operation: 'patchAccountsAccountIdClear', path: '/accounts/{account_id}/brand-protection/clear' },
    'patchAccountsAccountIdClear',
    async () => {
      await client.brandProtection.patchAccountsAccountIDClear('accountId');
    },
  );
  smokeCase(
    'brandProtection.listAccountsAccountDomainInfo:single',
    {
      operation: 'listAccountsAccountDomainInfo',
      path: '/accounts/{account_id}/brand-protection/domain-info',
    },
    'listAccountsAccountDomainInfo',
    async () => {
      await client.brandProtection.listAccountsAccountDomainInfo('accountId');
    },
  );
  smokeCase(
    'brandProtection.listAccountsAccountRecentSubmissions:single',
    {
      operation: 'listAccountsAccountRecentSubmissions',
      path: '/accounts/{account_id}/brand-protection/recent-submissions',
    },
    'listAccountsAccountRecentSubmissions',
    async () => {
      await client.brandProtection.listAccountsAccountRecentSubmissions('accountId');
    },
  );
  smokeCase(
    'brandProtection.patchAccountsAccountIdRefute:single',
    { operation: 'patchAccountsAccountIdRefute', path: '/accounts/{account_id}/brand-protection/refute' },
    'patchAccountsAccountIdRefute',
    async () => {
      await client.brandProtection.patchAccountsAccountIDRefute('accountId');
    },
  );
  smokeCase(
    'brandProtection.listAccountsAccountSubmissionInfo:single',
    {
      operation: 'listAccountsAccountSubmissionInfo',
      path: '/accounts/{account_id}/brand-protection/submission-info',
    },
    'listAccountsAccountSubmissionInfo',
    async () => {
      await client.brandProtection.listAccountsAccountSubmissionInfo('accountId');
    },
  );
  smokeCase(
    'brandProtection.postAccountsAccountIdSubmit:single',
    { operation: 'postAccountsAccountIdSubmit', path: '/accounts/{account_id}/brand-protection/submit' },
    'postAccountsAccountIdSubmit',
    async () => {
      const response = await client.brandProtection.postAccountsAccountIDSubmit('accountId');
    },
  );
  smokeCase(
    'brandProtection.listAccountsAccountTrackedDomains:single',
    {
      operation: 'listAccountsAccountTrackedDomains',
      path: '/accounts/{account_id}/brand-protection/tracked-domains',
    },
    'listAccountsAccountTrackedDomains',
    async () => {
      await client.brandProtection.listAccountsAccountTrackedDomains('accountId');
    },
  );
  smokeCase(
    'brandProtection.listAccountsAccountUrlInfo:single',
    { operation: 'listAccountsAccountUrlInfo', path: '/accounts/{account_id}/brand-protection/url-info' },
    'listAccountsAccountUrlInfo',
    async () => {
      const response = await client.brandProtection.listAccountsAccountURLInfo('accountId');
    },
  );
  smokeCase(
    'brandProtection.patchAccountsAccountIdVerify:single',
    { operation: 'patchAccountsAccountIdVerify', path: '/accounts/{account_id}/brand-protection/verify' },
    'patchAccountsAccountIdVerify',
    async () => {
      await client.brandProtection.patchAccountsAccountIDVerify('accountId');
    },
  );
});
