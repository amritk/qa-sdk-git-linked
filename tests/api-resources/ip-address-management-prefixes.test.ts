// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource ipAddressManagementPrefixes', () => {
  smokeCase(
    'ipAddressManagementPrefixes.uploadLoaDocument:single',
    { operation: 'uploadLoaDocument', path: '/accounts/{account_id}/addressing/loa_documents' },
    'uploadLoaDocument',
    async () => {
      const response = await client.ipAddressManagementPrefixes.uploadLoaDocument('accountId', {
        loa_document: '@document.pdf',
      });
    },
  );
  smokeCase(
    'ipAddressManagementPrefixes.downloadLoaDocument:single',
    {
      operation: 'downloadLoaDocument',
      path: '/accounts/{account_id}/addressing/loa_documents/{loa_document_id}/download',
    },
    'downloadLoaDocument',
    async () => {
      const response = await client.ipAddressManagementPrefixes.downloadLoaDocument('loaDocumentId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementPrefixes.list:single',
    { operation: 'list', path: '/accounts/{account_id}/addressing/prefixes' },
    'list',
    async () => {
      const response = await client.ipAddressManagementPrefixes.list('accountId');
    },
  );
  smokeCase(
    'ipAddressManagementPrefixes.create:required',
    { operation: 'create', path: '/accounts/{account_id}/addressing/prefixes' },
    'create: only required params',
    async () => {
      const response = await client.ipAddressManagementPrefixes.create('accountId', {
        asn: {},
        cidr: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementPrefixes.create:all',
    { operation: 'create', path: '/accounts/{account_id}/addressing/prefixes' },
    'create: required and optional params',
    async () => {
      const response = await client.ipAddressManagementPrefixes.create('accountId', {
        asn: {},
        cidr: {},
        delegate_loa_creation: {},
        description: {},
        loa_document_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementPrefixes.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}' },
    'delete',
    async () => {
      const response = await client.ipAddressManagementPrefixes.delete('prefixId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementPrefixes.details:single',
    { operation: 'details', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}' },
    'details',
    async () => {
      const response = await client.ipAddressManagementPrefixes.details('prefixId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementPrefixes.updateDescription:single',
    { operation: 'updateDescription', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}' },
    'updateDescription',
    async () => {
      const response = await client.ipAddressManagementPrefixes.updateDescription('prefixId', {
        account_id: {},
        description: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementPrefixes.validate:single',
    { operation: 'validate', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/validate' },
    'validate',
    async () => {
      const response = await client.ipAddressManagementPrefixes.validate('prefixId', {
        account_id: {},
      });
    },
  );
});
