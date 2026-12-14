// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessShortLivedCertificateCas', () => {
  smokeCase(
    'accessShortLivedCertificateCas.cAsListCAs:single',
    { operation: 'cAsListCAs', path: '/accounts/{account_id}/access/apps/ca' },
    'cAsListCAs',
    async () => {
      const response = await client.accessShortLivedCertificateCas.cAsListCas('accountId', {
        per_page: 100,
      });
    },
  );
  smokeCase(
    'accessShortLivedCertificateCas.cAsDeleteA:single',
    { operation: 'cAsDeleteA', path: '/accounts/{account_id}/access/apps/{app_id}/ca' },
    'cAsDeleteA',
    async () => {
      const response = await client.accessShortLivedCertificateCas.cAsDeleteA('appId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessShortLivedCertificateCas.cAsGetA:single',
    { operation: 'cAsGetA', path: '/accounts/{account_id}/access/apps/{app_id}/ca' },
    'cAsGetA',
    async () => {
      const response = await client.accessShortLivedCertificateCas.cAsGetA('appId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessShortLivedCertificateCas.cAsCreateA:single',
    { operation: 'cAsCreateA', path: '/accounts/{account_id}/access/apps/{app_id}/ca' },
    'cAsCreateA',
    async () => {
      const response = await client.accessShortLivedCertificateCas.cAsCreateA('appId', {
        account_id: {},
      });
    },
  );
});
