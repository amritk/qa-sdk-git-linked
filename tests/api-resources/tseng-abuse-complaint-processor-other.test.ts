// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource tsengAbuseComplaintProcessorOther', () => {
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listReports:required',
    { operation: 'listReports', path: '/accounts/{account_id}/abuse-reports' },
    'listReports: only required params',
    async () => {
      const tsengAbuseComplaintProcessorOther = await client.tsengAbuseComplaintProcessorOther.listReports(
        '023e105f4ecef8ad9ca31a8372d0c353',
      );
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listReports:all',
    { operation: 'listReports', path: '/accounts/{account_id}/abuse-reports' },
    'listReports: required and optional params',
    async () => {
      const tsengAbuseComplaintProcessorOther = await client.tsengAbuseComplaintProcessorOther.listReports(
        '023e105f4ecef8ad9ca31a8372d0c353',
        {
          page: 1,
          per_page: 1,
          sort: 'sort',
          domain: 'domain',
          created_before: '2009-11-10T23:00:00Z',
          created_after: '2009-11-10T23:00:00Z',
          status: {},
          type: {},
          mitigation_status: {},
        },
      );
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listSubmittedReports:required',
    { operation: 'listSubmittedReports', path: '/accounts/{account_id}/abuse-reports/submitted' },
    'listSubmittedReports: only required params',
    async () => {
      const response = await client.tsengAbuseComplaintProcessorOther.listSubmittedReports(
        '023e105f4ecef8ad9ca31a8372d0c353',
        {
          page: 1,
          per_page: 100,
        },
      );
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listSubmittedReports:all',
    { operation: 'listSubmittedReports', path: '/accounts/{account_id}/abuse-reports/submitted' },
    'listSubmittedReports: required and optional params',
    async () => {
      const response = await client.tsengAbuseComplaintProcessorOther.listSubmittedReports(
        '023e105f4ecef8ad9ca31a8372d0c353',
        {
          page: 1,
          per_page: 100,
          sort: 'sort',
          id: 'id',
          domain: ['domain'],
          created_before: '2024-01-01T00:00:00.000Z',
          created_after: '2024-01-01T00:00:00.000Z',
          status: [{}],
          type: [{}],
        },
      );
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.retrieveSubmittedReport:single',
    {
      operation: 'retrieveSubmittedReport',
      path: '/accounts/{account_id}/abuse-reports/submitted/{report_id}',
    },
    'retrieveSubmittedReport',
    async () => {
      const response = await client.tsengAbuseComplaintProcessorOther.retrieveSubmittedReport('reportId', {
        account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      });
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listSubmittedReportEmails:required',
    {
      operation: 'listSubmittedReportEmails',
      path: '/accounts/{account_id}/abuse-reports/submitted/{report_id}/emails',
    },
    'listSubmittedReportEmails: only required params',
    async () => {
      const response = await client.tsengAbuseComplaintProcessorOther.listSubmittedReportEmails('reportId', {
        account_id: '023e105f4ecef8ad9ca31a8372d0c353',
      });
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listSubmittedReportEmails:all',
    {
      operation: 'listSubmittedReportEmails',
      path: '/accounts/{account_id}/abuse-reports/submitted/{report_id}/emails',
    },
    'listSubmittedReportEmails: required and optional params',
    async () => {
      const response = await client.tsengAbuseComplaintProcessorOther.listSubmittedReportEmails('reportId', {
        account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        page: 1,
        per_page: 1,
      });
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.checkAppealEligibility:single',
    {
      operation: 'checkAppealEligibility',
      path: '/accounts/{account_id}/abuse-reports/{report_id}/appeals/eligibility',
    },
    'checkAppealEligibility',
    async () => {
      const tsengAbuseComplaintProcessorOther =
        await client.tsengAbuseComplaintProcessorOther.checkAppealEligibility('reportId', {
          account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        });
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listEmails:required',
    { operation: 'listEmails', path: '/accounts/{account_id}/abuse-reports/{report_id}/emails' },
    'listEmails: only required params',
    async () => {
      const tsengAbuseComplaintProcessorOther = await client.tsengAbuseComplaintProcessorOther.listEmails(
        'reportId',
        {
          account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        },
      );
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listEmails:all',
    { operation: 'listEmails', path: '/accounts/{account_id}/abuse-reports/{report_id}/emails' },
    'listEmails: required and optional params',
    async () => {
      const tsengAbuseComplaintProcessorOther = await client.tsengAbuseComplaintProcessorOther.listEmails(
        'reportId',
        {
          account_id: '023e105f4ecef8ad9ca31a8372d0c353',
          page: 1,
          per_page: 1,
        },
      );
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listMitigations:required',
    { operation: 'listMitigations', path: '/accounts/{account_id}/abuse-reports/{report_id}/mitigations' },
    'listMitigations: only required params',
    async () => {
      const tsengAbuseComplaintProcessorOther =
        await client.tsengAbuseComplaintProcessorOther.listMitigations('reportId', {
          account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        });
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.listMitigations:all',
    { operation: 'listMitigations', path: '/accounts/{account_id}/abuse-reports/{report_id}/mitigations' },
    'listMitigations: required and optional params',
    async () => {
      const tsengAbuseComplaintProcessorOther =
        await client.tsengAbuseComplaintProcessorOther.listMitigations('reportId', {
          account_id: '023e105f4ecef8ad9ca31a8372d0c353',
          page: 1,
          per_page: 1,
          sort: 'type,asc',
          type: {},
          effective_before: '2009-11-10T23:00:00Z',
          effective_after: '2009-11-10T23:00:00Z',
          status: {},
          entity_type: {},
        });
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.requestReview:single',
    {
      operation: 'requestReview',
      path: '/accounts/{account_id}/abuse-reports/{report_id}/mitigations/appeal',
    },
    'requestReview',
    async () => {
      const response = await client.tsengAbuseComplaintProcessorOther.requestReview('reportId', {
        account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        body: {},
      });
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.retrieveReport:single',
    { operation: 'retrieveReport', path: '/accounts/{account_id}/abuse-reports/{report_param}' },
    'retrieveReport',
    async () => {
      const tsengAbuseComplaintProcessorOther = await client.tsengAbuseComplaintProcessorOther.retrieveReport(
        'reportParam',
        {
          account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        },
      );
    },
  );
  smokeCase(
    'tsengAbuseComplaintProcessorOther.submitReport:single',
    { operation: 'submitReport', path: '/accounts/{account_id}/abuse-reports/{report_param}' },
    'submitReport',
    async () => {
      const response = await client.tsengAbuseComplaintProcessorOther.submitReport('reportParam', {
        account_id: '023e105f4ecef8ad9ca31a8372d0c353',
        body: {},
      });
    },
  );
});
