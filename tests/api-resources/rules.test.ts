// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource rules', () => {
  smokeCase(
    'rules.cloudforceOneDeleteAll:single',
    { operation: 'cloudforceOneDeleteAll', path: '/accounts/{account_id}/cloudforce-one/rules' },
    'cloudforceOneDeleteAll',
    async () => {
      const response = await client.rules.cloudforceOneDeleteAll('accountId');
    },
  );
  smokeCase(
    'rules.cloudforceOneList:required',
    { operation: 'cloudforceOneList', path: '/accounts/{account_id}/cloudforce-one/rules' },
    'cloudforceOneList: only required params',
    async () => {
      const response = await client.rules.cloudforceOneList('accountId', {
        limit: 50,
        offset: 0,
      });
    },
  );
  smokeCase(
    'rules.cloudforceOneList:all',
    { operation: 'cloudforceOneList', path: '/accounts/{account_id}/cloudforce-one/rules' },
    'cloudforceOneList: required and optional params',
    async () => {
      const response = await client.rules.cloudforceOneList('accountId', {
        namespace: 'namespace',
        path: 'path',
        recursive: 'true',
        search: 'malicious',
        is_public: 'true',
        limit: 50,
        offset: 0,
      });
    },
  );
  smokeCase(
    'rules.cloudforceOneCreate:required',
    { operation: 'cloudforceOneCreate', path: '/accounts/{account_id}/cloudforce-one/rules' },
    'cloudforceOneCreate: only required params',
    async () => {
      const response = await client.rules.cloudforceOneCreate('accountId');
    },
  );
  smokeCase(
    'rules.cloudforceOneCreate:all',
    { operation: 'cloudforceOneCreate', path: '/accounts/{account_id}/cloudforce-one/rules' },
    'cloudforceOneCreate: required and optional params',
    async () => {
      const response = await client.rules.cloudforceOneCreate('accountId', {});
    },
  );
  smokeCase(
    'rules.cloudforceOneRemoveAccountExemptions:required',
    {
      operation: 'cloudforceOneRemoveAccountExemptions',
      path: '/accounts/{account_id}/cloudforce-one/rules/exemptions',
    },
    'cloudforceOneRemoveAccountExemptions: only required params',
    async () => {
      const response = await client.rules.cloudforceOneRemoveAccountExemptions('accountId');
    },
  );
  smokeCase(
    'rules.cloudforceOneRemoveAccountExemptions:all',
    {
      operation: 'cloudforceOneRemoveAccountExemptions',
      path: '/accounts/{account_id}/cloudforce-one/rules/exemptions',
    },
    'cloudforceOneRemoveAccountExemptions: required and optional params',
    async () => {
      const response = await client.rules.cloudforceOneRemoveAccountExemptions('accountId', {});
    },
  );
  smokeCase(
    'rules.cloudforceOneGetExemptions:single',
    {
      operation: 'cloudforceOneGetExemptions',
      path: '/accounts/{account_id}/cloudforce-one/rules/exemptions',
    },
    'cloudforceOneGetExemptions',
    async () => {
      const response = await client.rules.cloudforceOneGetExemptions('accountId');
    },
  );
  smokeCase(
    'rules.cloudforceOneAddAccountExemptions:required',
    {
      operation: 'cloudforceOneAddAccountExemptions',
      path: '/accounts/{account_id}/cloudforce-one/rules/exemptions',
    },
    'cloudforceOneAddAccountExemptions: only required params',
    async () => {
      const response = await client.rules.cloudforceOneAddAccountExemptions('accountId');
    },
  );
  smokeCase(
    'rules.cloudforceOneAddAccountExemptions:all',
    {
      operation: 'cloudforceOneAddAccountExemptions',
      path: '/accounts/{account_id}/cloudforce-one/rules/exemptions',
    },
    'cloudforceOneAddAccountExemptions: required and optional params',
    async () => {
      const response = await client.rules.cloudforceOneAddAccountExemptions('accountId', {});
    },
  );
  smokeCase(
    'rules.cloudforceOneUpdateAccountExemptions:required',
    {
      operation: 'cloudforceOneUpdateAccountExemptions',
      path: '/accounts/{account_id}/cloudforce-one/rules/exemptions',
    },
    'cloudforceOneUpdateAccountExemptions: only required params',
    async () => {
      const response = await client.rules.cloudforceOneUpdateAccountExemptions('accountId');
    },
  );
  smokeCase(
    'rules.cloudforceOneUpdateAccountExemptions:all',
    {
      operation: 'cloudforceOneUpdateAccountExemptions',
      path: '/accounts/{account_id}/cloudforce-one/rules/exemptions',
    },
    'cloudforceOneUpdateAccountExemptions: required and optional params',
    async () => {
      const response = await client.rules.cloudforceOneUpdateAccountExemptions('accountId', {});
    },
  );
  smokeCase(
    'rules.cloudforceOneGetManaged:single',
    { operation: 'cloudforceOneGetManaged', path: '/accounts/{account_id}/cloudforce-one/rules/managed' },
    'cloudforceOneGetManaged',
    async () => {
      const rule = await client.rules.cloudforceOneGetManaged('accountId');
    },
  );
  smokeCase(
    'rules.search:required',
    { operation: 'search', path: '/accounts/{account_id}/cloudforce-one/rules/search' },
    'search: only required params',
    async () => {
      const response = await client.rules.search('accountId', {
        limit: 50,
        offset: 0,
        query: 'obfuscated proxy worker',
        mode: 'hybrid',
      });
    },
  );
  smokeCase(
    'rules.search:all',
    { operation: 'search', path: '/accounts/{account_id}/cloudforce-one/rules/search' },
    'search: required and optional params',
    async () => {
      const response = await client.rules.search('accountId', {
        namespace: 'namespace',
        path: 'path',
        recursive: 'true',
        search: 'malicious',
        is_public: 'true',
        limit: 50,
        offset: 0,
        query: 'obfuscated proxy worker',
        mode: 'hybrid',
        language: 'yara',
      });
    },
  );
  smokeCase(
    'rules.cloudforceOneGetStats:single',
    { operation: 'cloudforceOneGetStats', path: '/accounts/{account_id}/cloudforce-one/rules/stats' },
    'cloudforceOneGetStats',
    async () => {
      const response = await client.rules.cloudforceOneGetStats('accountId');
    },
  );
  smokeCase(
    'rules.cloudforceOneListEmail:required',
    { operation: 'cloudforceOneListEmail', path: '/accounts/{account_id}/cloudforce-one/rules/structured' },
    'cloudforceOneListEmail: only required params',
    async () => {
      const response = await client.rules.cloudforceOneListEmail('accountId', {
        limit: 50,
        offset: 0,
      });
    },
  );
  smokeCase(
    'rules.cloudforceOneListEmail:all',
    { operation: 'cloudforceOneListEmail', path: '/accounts/{account_id}/cloudforce-one/rules/structured' },
    'cloudforceOneListEmail: required and optional params',
    async () => {
      const response = await client.rules.cloudforceOneListEmail('accountId', {
        limit: 50,
        offset: 0,
        search: 'search',
      });
    },
  );
  smokeCase(
    'rules.cloudforceOneCreateEmail:required',
    { operation: 'cloudforceOneCreateEmail', path: '/accounts/{account_id}/cloudforce-one/rules/structured' },
    'cloudforceOneCreateEmail: only required params',
    async () => {
      const response = await client.rules.cloudforceOneCreateEmail('accountId', {
        condition: {},
        enabled: true,
        name: 'x',
        strings: [],
      });
    },
  );
  smokeCase(
    'rules.cloudforceOneCreateEmail:all',
    { operation: 'cloudforceOneCreateEmail', path: '/accounts/{account_id}/cloudforce-one/rules/structured' },
    'cloudforceOneCreateEmail: required and optional params',
    async () => {
      const response = await client.rules.cloudforceOneCreateEmail('accountId', {
        condition: {},
        description: '',
        enabled: true,
        meta: [{}],
        name: 'x',
        strings: [],
      });
    },
  );
});
