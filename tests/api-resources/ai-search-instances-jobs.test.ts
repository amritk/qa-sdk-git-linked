// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiSearchInstancesJobs', () => {
  smokeCase(
    'aiSearchInstancesJobs.list:single',
    { operation: 'list', path: '/accounts/{account_id}/ai-search/instances/{id}/jobs' },
    'list',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.list('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.create:required',
    { operation: 'create', path: '/accounts/{account_id}/ai-search/instances/{id}/jobs' },
    'create: only required params',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.create('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.create:all',
    { operation: 'create', path: '/accounts/{account_id}/ai-search/instances/{id}/jobs' },
    'create: required and optional params',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.create('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        description: '',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.retrieve:single',
    { operation: 'retrieve', path: '/accounts/{account_id}/ai-search/instances/{id}/jobs/{job_id}' },
    'retrieve',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.retrieve('jobId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.changeStatus:single',
    { operation: 'changeStatus', path: '/accounts/{account_id}/ai-search/instances/{id}/jobs/{job_id}' },
    'changeStatus',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.changeStatus('jobId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        action: 'cancel',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.listLogs:single',
    { operation: 'listLogs', path: '/accounts/{account_id}/ai-search/instances/{id}/jobs/{job_id}/logs' },
    'listLogs',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.listLogs('jobId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.namespaceList:single',
    {
      operation: 'namespaceList',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/jobs',
    },
    'namespaceList',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.namespaceList('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.namespaceCreate:required',
    {
      operation: 'namespaceCreate',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/jobs',
    },
    'namespaceCreate: only required params',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.namespaceCreate('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.namespaceCreate:all',
    {
      operation: 'namespaceCreate',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/jobs',
    },
    'namespaceCreate: required and optional params',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.namespaceCreate('my-ai-search', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        description: '',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.namespaceGet:single',
    {
      operation: 'namespaceGet',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/jobs/{job_id}',
    },
    'namespaceGet',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.namespaceGet('jobId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.namespaceChangeStatus:single',
    {
      operation: 'namespaceChangeStatus',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/jobs/{job_id}',
    },
    'namespaceChangeStatus',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.namespaceChangeStatus('jobId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        action: 'cancel',
      });
    },
  );
  smokeCase(
    'aiSearchInstancesJobs.namespaceListLogs:single',
    {
      operation: 'namespaceListLogs',
      path: '/accounts/{account_id}/ai-search/namespaces/{name}/instances/{id}/jobs/{job_id}/logs',
    },
    'namespaceListLogs',
    async () => {
      const aiSearchInstancesJob = await client.aiSearchInstancesJobs.namespaceListLogs('jobId', {
        id: 'my-ai-search',
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        name: 'name',
        page: 1,
        per_page: 20,
      });
    },
  );
});
