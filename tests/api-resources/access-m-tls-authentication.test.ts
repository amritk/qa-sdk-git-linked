// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessMTlsAuthentication', () => {
  smokeCase(
    'accessMTlsAuthentication.mtlsListMtlsCertificates:single',
    { operation: 'mtlsListMtlsCertificates', path: '/accounts/{account_id}/access/certificates' },
    'mtlsListMtlsCertificates',
    async () => {
      const response = await client.accessMTLSAuthentication.mtlsListMTLSCertificates('accountId', {
        per_page: 50,
      });
    },
  );
  smokeCase(
    'accessMTlsAuthentication.mtlsAddAnMtlsCertificate:required',
    { operation: 'mtlsAddAnMtlsCertificate', path: '/accounts/{account_id}/access/certificates' },
    'mtlsAddAnMtlsCertificate: only required params',
    async () => {
      const response = await client.accessMTLSAuthentication.mtlsAddAnMTLSCertificate('accountId', {
        certificate:
          '-----BEGIN CERTIFICATE-----\nMIIGAjCCA+qgAwIBAgIJAI7kymlF7CWT...N4RI7KKB7nikiuUf8vhULKy5IX10\nDrUtmu/B\n-----END CERTIFICATE-----',
        name: {},
      });
    },
  );
  smokeCase(
    'accessMTlsAuthentication.mtlsAddAnMtlsCertificate:all',
    { operation: 'mtlsAddAnMtlsCertificate', path: '/accounts/{account_id}/access/certificates' },
    'mtlsAddAnMtlsCertificate: required and optional params',
    async () => {
      const response = await client.accessMTLSAuthentication.mtlsAddAnMTLSCertificate('accountId', {
        associated_hostnames: {},
        certificate:
          '-----BEGIN CERTIFICATE-----\nMIIGAjCCA+qgAwIBAgIJAI7kymlF7CWT...N4RI7KKB7nikiuUf8vhULKy5IX10\nDrUtmu/B\n-----END CERTIFICATE-----',
        name: {},
      });
    },
  );
  smokeCase(
    'accessMTlsAuthentication.mtlsListMtlsCertificatesHostnameSettings:single',
    {
      operation: 'mtlsListMtlsCertificatesHostnameSettings',
      path: '/accounts/{account_id}/access/certificates/settings',
    },
    'mtlsListMtlsCertificatesHostnameSettings',
    async () => {
      const response =
        await client.accessMTLSAuthentication.mtlsListMTLSCertificatesHostnameSettings('accountId');
    },
  );
  smokeCase(
    'accessMTlsAuthentication.mtlsUpdateAnMtlsCertificateSettings:single',
    {
      operation: 'mtlsUpdateAnMtlsCertificateSettings',
      path: '/accounts/{account_id}/access/certificates/settings',
    },
    'mtlsUpdateAnMtlsCertificateSettings',
    async () => {
      const response = await client.accessMTLSAuthentication.mtlsUpdateAnMTLSCertificateSettings(
        'accountId',
        {
          settings: [{}],
        },
      );
    },
  );
  smokeCase(
    'accessMTlsAuthentication.mtlsDeleteAnMtlsCertificate:single',
    {
      operation: 'mtlsDeleteAnMtlsCertificate',
      path: '/accounts/{account_id}/access/certificates/{certificate_id}',
    },
    'mtlsDeleteAnMtlsCertificate',
    async () => {
      const response = await client.accessMTLSAuthentication.mtlsDeleteAnMTLSCertificate('certificateId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessMTlsAuthentication.mtlsGetAnMtlsCertificate:single',
    {
      operation: 'mtlsGetAnMtlsCertificate',
      path: '/accounts/{account_id}/access/certificates/{certificate_id}',
    },
    'mtlsGetAnMtlsCertificate',
    async () => {
      const response = await client.accessMTLSAuthentication.mtlsGetAnMTLSCertificate('certificateId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessMTlsAuthentication.mtlsUpdateAnMtlsCertificate:required',
    {
      operation: 'mtlsUpdateAnMtlsCertificate',
      path: '/accounts/{account_id}/access/certificates/{certificate_id}',
    },
    'mtlsUpdateAnMtlsCertificate: only required params',
    async () => {
      const response = await client.accessMTLSAuthentication.mtlsUpdateAnMTLSCertificate('certificateId', {
        account_id: {},
        associated_hostnames: {},
      });
    },
  );
  smokeCase(
    'accessMTlsAuthentication.mtlsUpdateAnMtlsCertificate:all',
    {
      operation: 'mtlsUpdateAnMtlsCertificate',
      path: '/accounts/{account_id}/access/certificates/{certificate_id}',
    },
    'mtlsUpdateAnMtlsCertificate: required and optional params',
    async () => {
      const response = await client.accessMTLSAuthentication.mtlsUpdateAnMTLSCertificate('certificateId', {
        account_id: {},
        associated_hostnames: {},
        name: {},
      });
    },
  );
});
