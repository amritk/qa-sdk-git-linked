// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessIdPFederationGrants', () => {
  smokeCase(
    'accessIdPFederationGrants.idpList:single',
    { operation: 'idpList', path: '/accounts/{account_id}/access/idp_federation_grants' },
    'idpList',
    async () => {
      const response = await client.accessIdPFederationGrants.idpList('accountId');
    },
  );
  smokeCase(
    'accessIdPFederationGrants.idpCreate:single',
    { operation: 'idpCreate', path: '/accounts/{account_id}/access/idp_federation_grants' },
    'idpCreate',
    async () => {
      const response = await client.accessIdPFederationGrants.idpCreate('accountId', {});
    },
  );
  smokeCase(
    'accessIdPFederationGrants.idpDelete:single',
    { operation: 'idpDelete', path: '/accounts/{account_id}/access/idp_federation_grants/{grant_id}' },
    'idpDelete',
    async () => {
      const response = await client.accessIdPFederationGrants.idpDelete('grantId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessIdPFederationGrants.idpGet:single',
    { operation: 'idpGet', path: '/accounts/{account_id}/access/idp_federation_grants/{grant_id}' },
    'idpGet',
    async () => {
      const response = await client.accessIdPFederationGrants.idpGet('grantId', {
        account_id: {},
      });
    },
  );
});
