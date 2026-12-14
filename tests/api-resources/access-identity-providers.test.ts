// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessIdentityProviders', () => {
  smokeCase(
    'accessIdentityProviders.list:required',
    { operation: 'list', path: '/accounts/{account_id}/access/identity_providers' },
    'list: only required params',
    async () => {
      const response = await client.accessIdentityProviders.list('accountId', {
        per_page: 200,
      });
    },
  );
  smokeCase(
    'accessIdentityProviders.list:all',
    { operation: 'list', path: '/accounts/{account_id}/access/identity_providers' },
    'list: required and optional params',
    async () => {
      const response = await client.accessIdentityProviders.list('accountId', {
        scim_enabled: 'scimEnabled',
        per_page: 200,
      });
    },
  );
  smokeCase(
    'accessIdentityProviders.createAn:single',
    { operation: 'createAn', path: '/accounts/{account_id}/access/identity_providers' },
    'createAn',
    async () => {
      const response = await client.accessIdentityProviders.createAn('accountId', {});
    },
  );
  smokeCase(
    'accessIdentityProviders.deleteAn:single',
    {
      operation: 'deleteAn',
      path: '/accounts/{account_id}/access/identity_providers/{identity_provider_id}',
    },
    'deleteAn',
    async () => {
      const response = await client.accessIdentityProviders.deleteAn('identityProviderId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessIdentityProviders.retrieveAn:single',
    {
      operation: 'retrieveAn',
      path: '/accounts/{account_id}/access/identity_providers/{identity_provider_id}',
    },
    'retrieveAn',
    async () => {
      const response = await client.accessIdentityProviders.retrieveAn('identityProviderId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessIdentityProviders.updateAn:single',
    {
      operation: 'updateAn',
      path: '/accounts/{account_id}/access/identity_providers/{identity_provider_id}',
    },
    'updateAn',
    async () => {
      const response = await client.accessIdentityProviders.updateAn('identityProviderId', {
        account_id: {},
        body: {},
      });
    },
  );
  smokeCase(
    'accessIdentityProviders.createSamlCertificateFor:single',
    {
      operation: 'createSamlCertificateFor',
      path: '/accounts/{account_id}/access/identity_providers/{identity_provider_id}/saml_certificate',
    },
    'createSamlCertificateFor',
    async () => {
      const response = await client.accessIdentityProviders.createSamlCertificateFor('identityProviderId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessIdentityProviders.listScimGroupResources:required',
    {
      operation: 'listScimGroupResources',
      path: '/accounts/{account_id}/access/identity_providers/{identity_provider_id}/scim/groups',
    },
    'listScimGroupResources: only required params',
    async () => {
      const response = await client.accessIdentityProviders.listScimGroupResources('identityProviderId', {
        account_id: {},
        per_page: 100,
      });
    },
  );
  smokeCase(
    'accessIdentityProviders.listScimGroupResources:all',
    {
      operation: 'listScimGroupResources',
      path: '/accounts/{account_id}/access/identity_providers/{identity_provider_id}/scim/groups',
    },
    'listScimGroupResources: required and optional params',
    async () => {
      const response = await client.accessIdentityProviders.listScimGroupResources('identityProviderId', {
        account_id: {},
        cf_resource_id: {},
        idp_resource_id: {},
        name: {},
        per_page: 100,
      });
    },
  );
  smokeCase(
    'accessIdentityProviders.listScimUserResources:required',
    {
      operation: 'listScimUserResources',
      path: '/accounts/{account_id}/access/identity_providers/{identity_provider_id}/scim/users',
    },
    'listScimUserResources: only required params',
    async () => {
      const response = await client.accessIdentityProviders.listScimUserResources('identityProviderId', {
        account_id: {},
        per_page: 100,
      });
    },
  );
  smokeCase(
    'accessIdentityProviders.listScimUserResources:all',
    {
      operation: 'listScimUserResources',
      path: '/accounts/{account_id}/access/identity_providers/{identity_provider_id}/scim/users',
    },
    'listScimUserResources: required and optional params',
    async () => {
      const response = await client.accessIdentityProviders.listScimUserResources('identityProviderId', {
        account_id: {},
        cf_resource_id: {},
        idp_resource_id: {},
        username: {},
        email: {},
        name: {},
        per_page: 100,
      });
    },
  );
});
