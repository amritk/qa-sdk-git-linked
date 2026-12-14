// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource botnetThreatFeed', () => {
  smokeCase(
    'botnetThreatFeed.listDayReport:required',
    { operation: 'listDayReport', path: '/accounts/{account_id}/botnet_feed/asn/{asn_id}/day_report' },
    'listDayReport: only required params',
    async () => {
      const botnetThreatFeed = await client.botnetThreatFeed.listDayReport('asnId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'botnetThreatFeed.listDayReport:all',
    { operation: 'listDayReport', path: '/accounts/{account_id}/botnet_feed/asn/{asn_id}/day_report' },
    'listDayReport: required and optional params',
    async () => {
      const botnetThreatFeed = await client.botnetThreatFeed.listDayReport('asnId', {
        account_id: {},
        date: {},
      });
    },
  );
  smokeCase(
    'botnetThreatFeed.listFullReport:single',
    { operation: 'listFullReport', path: '/accounts/{account_id}/botnet_feed/asn/{asn_id}/full_report' },
    'listFullReport',
    async () => {
      const botnetThreatFeed = await client.botnetThreatFeed.listFullReport('asnId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'botnetThreatFeed.listAsn:single',
    { operation: 'listAsn', path: '/accounts/{account_id}/botnet_feed/configs/asn' },
    'listAsn',
    async () => {
      const botnetThreatFeed = await client.botnetThreatFeed.listASN('accountId');
    },
  );
  smokeCase(
    'botnetThreatFeed.deleteAsn:single',
    { operation: 'deleteAsn', path: '/accounts/{account_id}/botnet_feed/configs/asn/{asn_id}' },
    'deleteAsn',
    async () => {
      const botnetThreatFeed = await client.botnetThreatFeed.deleteASN('asnId', {
        account_id: {},
      });
    },
  );
});
