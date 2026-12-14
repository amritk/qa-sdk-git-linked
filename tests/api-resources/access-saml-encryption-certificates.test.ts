// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessSamlEncryptionCertificates', () => {
  smokeCase(
    'accessSamlEncryptionCertificates.listSets:required',
    { operation: 'listSets', path: '/accounts/{account_id}/access/saml_certificates' },
    'listSets: only required params',
    async () => {
      const response = await client.accessSamlEncryptionCertificates.listSets('accountId', {
        page: 1,
        per_page: 25,
      });
    },
  );
  smokeCase(
    'accessSamlEncryptionCertificates.listSets:all',
    { operation: 'listSets', path: '/accounts/{account_id}/access/saml_certificates' },
    'listSets: required and optional params',
    async () => {
      const response = await client.accessSamlEncryptionCertificates.listSets('accountId', {
        page: 1,
        per_page: 25,
        id: 'a5bb4b3f-c2d1-4e6a-8f9b-1d3e4f5a6b7c,f174e90a-fafe-4643-bbbc-4a0ed4fc8415',
      });
    },
  );
  smokeCase(
    'accessSamlEncryptionCertificates.retrieveSet:single',
    { operation: 'retrieveSet', path: '/accounts/{account_id}/access/saml_certificates/{saml_cert_set_id}' },
    'retrieveSet',
    async () => {
      const response = await client.accessSamlEncryptionCertificates.retrieveSet('samlCertSetId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessSamlEncryptionCertificates.listPem:single',
    { operation: 'listPem', path: '/accounts/{account_id}/access/saml_certificates/{saml_cert_set_id}/pem' },
    'listPem',
    async () => {
      const response = await client.accessSamlEncryptionCertificates.listPem('samlCertSetId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessSamlEncryptionCertificates.rotate:single',
    {
      operation: 'rotate',
      path: '/accounts/{account_id}/access/saml_certificates/{saml_cert_set_id}/rotate',
    },
    'rotate',
    async () => {
      const response = await client.accessSamlEncryptionCertificates.rotate('samlCertSetId', {
        account_id: {},
      });
    },
  );
});
