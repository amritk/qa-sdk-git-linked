// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource requestForInformationRfi', () => {
  smokeCase(
    'requestForInformationRfi.cloudforceOneList:single',
    { operation: 'cloudforceOneList', path: '/accounts/{account_id}/cloudforce-one/requests' },
    'cloudforceOneList',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneList(
        'accountId',
        {},
      );
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneConstants:single',
    { operation: 'cloudforceOneConstants', path: '/accounts/{account_id}/cloudforce-one/requests/constants' },
    'cloudforceOneConstants',
    async () => {
      const requestForInformationRfi =
        await client.requestForInformationRfi.cloudforceOneConstants('accountId');
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneNew:single',
    { operation: 'cloudforceOneNew', path: '/accounts/{account_id}/cloudforce-one/requests/new' },
    'cloudforceOneNew',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneNew(
        'accountId',
        {},
      );
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneQuota:single',
    { operation: 'cloudforceOneQuota', path: '/accounts/{account_id}/cloudforce-one/requests/quota' },
    'cloudforceOneQuota',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneQuota('accountId');
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneTypes:single',
    { operation: 'cloudforceOneTypes', path: '/accounts/{account_id}/cloudforce-one/requests/types' },
    'cloudforceOneTypes',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneTypes('accountId');
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneDelete:single',
    { operation: 'cloudforceOneDelete', path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}' },
    'cloudforceOneDelete',
    async () => {
      const response = await client.requestForInformationRfi.cloudforceOneDelete('requestId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneGet:single',
    { operation: 'cloudforceOneGet', path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}' },
    'cloudforceOneGet',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneGet('requestId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneUpdate:single',
    { operation: 'cloudforceOneUpdate', path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}' },
    'cloudforceOneUpdate',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneUpdate(
        'requestId',
        {
          account_id: {},
          body: {},
        },
      );
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneAssetList:single',
    {
      operation: 'cloudforceOneAssetList',
      path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}/asset',
    },
    'cloudforceOneAssetList',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneAssetList(
        'requestId',
        {
          account_id: {},
          body: {},
        },
      );
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneAssetNew:single',
    {
      operation: 'cloudforceOneAssetNew',
      path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}/asset/new',
    },
    'cloudforceOneAssetNew',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneAssetNew(
        'requestId',
        {
          account_id: {},
          body: {},
        },
      );
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneAssetDelete:single',
    {
      operation: 'cloudforceOneAssetDelete',
      path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}/asset/{asset_id}',
    },
    'cloudforceOneAssetDelete',
    async () => {
      const response = await client.requestForInformationRfi.cloudforceOneAssetDelete('assetId', {
        account_id: {},
        request_id: {},
      });
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneAssetGet:single',
    {
      operation: 'cloudforceOneAssetGet',
      path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}/asset/{asset_id}',
    },
    'cloudforceOneAssetGet',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneAssetGet(
        'assetId',
        {
          account_id: {},
          request_id: {},
        },
      );
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneAssetUpdate:single',
    {
      operation: 'cloudforceOneAssetUpdate',
      path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}/asset/{asset_id}',
    },
    'cloudforceOneAssetUpdate',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneAssetUpdate(
        'assetId',
        {
          account_id: {},
          request_id: {},
          body: {},
        },
      );
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneMessageList:single',
    {
      operation: 'cloudforceOneMessageList',
      path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}/message',
    },
    'cloudforceOneMessageList',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneMessageList(
        'requestId',
        {
          account_id: {},
          body: {},
        },
      );
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneMessageNew:single',
    {
      operation: 'cloudforceOneMessageNew',
      path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}/message/new',
    },
    'cloudforceOneMessageNew',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneMessageNew(
        'requestId',
        {
          account_id: {},
          body: {},
        },
      );
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneMessageDelete:single',
    {
      operation: 'cloudforceOneMessageDelete',
      path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}/message/{message_id}',
    },
    'cloudforceOneMessageDelete',
    async () => {
      const response = await client.requestForInformationRfi.cloudforceOneMessageDelete(1, {
        account_id: {},
        request_id: {},
      });
    },
  );
  smokeCase(
    'requestForInformationRfi.cloudforceOneMessageUpdate:single',
    {
      operation: 'cloudforceOneMessageUpdate',
      path: '/accounts/{account_id}/cloudforce-one/requests/{request_id}/message/{message_id}',
    },
    'cloudforceOneMessageUpdate',
    async () => {
      const requestForInformationRfi = await client.requestForInformationRfi.cloudforceOneMessageUpdate(1, {
        account_id: {},
        request_id: {},
        body: {},
      });
    },
  );
});
