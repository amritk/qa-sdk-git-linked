// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource ipAddressManagementAddressMaps', () => {
  smokeCase(
    'ipAddressManagementAddressMaps.list:single',
    { operation: 'list', path: '/accounts/{account_id}/addressing/address_maps' },
    'list',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.list('accountId');
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.create:required',
    { operation: 'create', path: '/accounts/{account_id}/addressing/address_maps' },
    'create: only required params',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.create('accountId', {});
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.create:all',
    { operation: 'create', path: '/accounts/{account_id}/addressing/address_maps' },
    'create: required and optional params',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.create('accountId', {
        description: {},
        enabled: {},
        ips: ['192.0.2.1'],
        memberships: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}' },
    'delete',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.delete('addressMapId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.details:single',
    { operation: 'details', path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}' },
    'details',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.details('addressMapId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.update:required',
    { operation: 'update', path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}' },
    'update: only required params',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.update('addressMapId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.update:all',
    { operation: 'update', path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}' },
    'update: required and optional params',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.update('addressMapId', {
        account_id: {},
        default_sni: {},
        description: {},
        enabled: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.deleteAnAccountMembershipFromAn:single',
    {
      operation: 'deleteAnAccountMembershipFromAn',
      path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}/accounts/{member_account_id}',
    },
    'deleteAnAccountMembershipFromAn',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.deleteAnAccountMembershipFromAn(
        'memberAccountId',
        {
          account_id: {},
          address_map_id: {},
        },
      );
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.createAnAccountMembershipToAn:single',
    {
      operation: 'createAnAccountMembershipToAn',
      path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}/accounts/{member_account_id}',
    },
    'createAnAccountMembershipToAn',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.createAnAccountMembershipToAn(
        'memberAccountId',
        {
          account_id: {},
          address_map_id: {},
        },
      );
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.deleteAnFromAn:single',
    {
      operation: 'deleteAnFromAn',
      path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}/ips/{ip_address}',
    },
    'deleteAnFromAn',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.deleteAnFromAn('ipAddress', {
        address_map_id: {},
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.createAnToAn:single',
    {
      operation: 'createAnToAn',
      path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}/ips/{ip_address}',
    },
    'createAnToAn',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.createAnToAn('ipAddress', {
        address_map_id: {},
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.deleteAZoneMembershipFromAn:single',
    {
      operation: 'deleteAZoneMembershipFromAn',
      path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}/zones/{zone_id}',
    },
    'deleteAZoneMembershipFromAn',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.deleteAZoneMembershipFromAn('zoneId', {
        address_map_id: {},
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementAddressMaps.createAZoneMembershipToAn:single',
    {
      operation: 'createAZoneMembershipToAn',
      path: '/accounts/{account_id}/addressing/address_maps/{address_map_id}/zones/{zone_id}',
    },
    'createAZoneMembershipToAn',
    async () => {
      const response = await client.ipAddressManagementAddressMaps.createAZoneMembershipToAn('zoneId', {
        address_map_id: {},
        account_id: {},
      });
    },
  );
});
