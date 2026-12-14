// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../../smoke-support';

describe.concurrent('resource brapi', () => {
  smokeCase(
    'brapi.postAccessibilityTree:required',
    {
      operation: 'postAccessibilityTree',
      path: '/accounts/{account_id}/browser-rendering/accessibilityTree',
    },
    'postAccessibilityTree: only required params',
    async () => {
      const brapi = await client.brapi.postAccessibilityTree('accountId', {
        cacheTTL: 5,
        gotoOptions: {},
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
      });
    },
  );
  smokeCase(
    'brapi.postAccessibilityTree:all',
    {
      operation: 'postAccessibilityTree',
      path: '/accounts/{account_id}/browser-rendering/accessibilityTree',
    },
    'postAccessibilityTree: required and optional params',
    async () => {
      const brapi = await client.brapi.postAccessibilityTree('accountId', {
        cacheTTL: 5,
        actionTimeout: 0,
        addScriptTag: [{}],
        addStyleTag: [{}],
        allowRequestPattern: [''],
        allowResourceTypes: ['document'],
        authenticate: {
          password: 'x',
          username: 'x',
        },
        bestAttempt: false,
        cookies: [
          {
            name: '',
            value: '',
          },
        ],
        emulateMediaType: '',
        gotoOptions: {},
        html: '<h1>Hello World!</h1>',
        interestingOnly: false,
        rejectRequestPattern: [''],
        rejectResourceTypes: ['document'],
        root: '',
        setExtraHTTPHeaders: {},
        setJavaScriptEnabled: false,
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        waitForSelector: {
          hidden: true,
          selector: '',
          timeout: 0,
          visible: true,
        },
        waitForTimeout: 0,
      });
    },
  );
  smokeCase(
    'brapi.postContent:required',
    { operation: 'postContent', path: '/accounts/{account_id}/browser-rendering/content' },
    'postContent: only required params',
    async () => {
      const brapi = await client.brapi.postContent('accountId', {
        cacheTTL: 5,
        gotoOptions: {},
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
      });
    },
  );
  smokeCase(
    'brapi.postContent:all',
    { operation: 'postContent', path: '/accounts/{account_id}/browser-rendering/content' },
    'postContent: required and optional params',
    async () => {
      const brapi = await client.brapi.postContent('accountId', {
        cacheTTL: 5,
        actionTimeout: 0,
        addScriptTag: [{}],
        addStyleTag: [{}],
        allowRequestPattern: [''],
        allowResourceTypes: ['document'],
        authenticate: {
          password: 'x',
          username: 'x',
        },
        bestAttempt: false,
        cookies: [
          {
            name: '',
            value: '',
          },
        ],
        emulateMediaType: '',
        gotoOptions: {},
        html: '<h1>Hello World!</h1>',
        rejectRequestPattern: [''],
        rejectResourceTypes: ['document'],
        setExtraHTTPHeaders: {},
        setJavaScriptEnabled: false,
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        waitForSelector: {
          hidden: true,
          selector: '',
          timeout: 0,
          visible: true,
        },
        waitForTimeout: 0,
      });
    },
  );
  smokeCase(
    'brapi.postCrawl:single',
    { operation: 'postCrawl', path: '/accounts/{account_id}/browser-rendering/crawl' },
    'postCrawl',
    async () => {
      const brapi = await client.brapi.postCrawl('accountId', {
        cacheTTL: 5,
      });
    },
  );
  smokeCase(
    'brapi.deleteCancelCrawl:single',
    { operation: 'deleteCancelCrawl', path: '/accounts/{account_id}/browser-rendering/crawl/{job_id}' },
    'deleteCancelCrawl',
    async () => {
      const brapi = await client.brapi.deleteCancelCrawl('jobId', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'brapi.retrieveCrawlResult:required',
    { operation: 'retrieveCrawlResult', path: '/accounts/{account_id}/browser-rendering/crawl/{job_id}' },
    'retrieveCrawlResult: only required params',
    async () => {
      const brapi = await client.brapi.retrieveCrawlResult('jobId', {
        account_id: 'accountId',
        cacheTTL: 5,
        cursor: 0,
        limit: 50,
      });
    },
  );
  smokeCase(
    'brapi.retrieveCrawlResult:all',
    { operation: 'retrieveCrawlResult', path: '/accounts/{account_id}/browser-rendering/crawl/{job_id}' },
    'retrieveCrawlResult: required and optional params',
    async () => {
      const brapi = await client.brapi.retrieveCrawlResult('jobId', {
        account_id: 'accountId',
        cacheTTL: 5,
        status: 'queued',
        cursor: 0,
        limit: 50,
      });
    },
  );
  smokeCase(
    'brapi.listDevtoolsBrowserAcquire:required',
    {
      operation: 'listDevtoolsBrowserAcquire',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser',
    },
    'listDevtoolsBrowserAcquire: only required params',
    async () => {
      const socket = client.brapi.listDevtoolsBrowserAcquire('accountId', {
        keep_alive: 60000,
        lab: false,
        recording: false,
      });
      try {
        // Stop at the first proof a side works: the server accepted the upgrade (`open`) or sent a
        // payload (`message`/`raw`). Leaving the socket open would keep the worker alive.
        for await (const message of socket) {
          if (message.type === 'open' || message.type === 'message' || message.type === 'raw') break;
        }
      } finally {
        socket.close();
      }
    },
  );
  smokeCase(
    'brapi.listDevtoolsBrowserAcquire:all',
    {
      operation: 'listDevtoolsBrowserAcquire',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser',
    },
    'listDevtoolsBrowserAcquire: required and optional params',
    async () => {
      const socket = client.brapi.listDevtoolsBrowserAcquire('accountId', {
        keep_alive: 60000,
        lab: false,
        recording: false,
        'cf-brapi-guardrails': 'eyJhbGxvd2VkRG9tYWlucyI6WyIqLmV4YW1wbGUuY29tIl19',
      });
      try {
        // Stop at the first proof a side works: the server accepted the upgrade (`open`) or sent a
        // payload (`message`/`raw`). Leaving the socket open would keep the worker alive.
        for await (const message of socket) {
          if (message.type === 'open' || message.type === 'message' || message.type === 'raw') break;
        }
      } finally {
        socket.close();
      }
    },
  );
  smokeCase(
    'brapi.postDevtoolsAcquire:required',
    { operation: 'postDevtoolsAcquire', path: '/accounts/{account_id}/browser-rendering/devtools/browser' },
    'postDevtoolsAcquire: only required params',
    async () => {
      const brapi = await client.brapi.postDevtoolsAcquire('accountId', {
        keep_alive: 60000,
        lab: false,
        targets: false,
        liveViewUrlExpiresInMs: 300000,
        recording: false,
      });
    },
  );
  smokeCase(
    'brapi.postDevtoolsAcquire:all',
    { operation: 'postDevtoolsAcquire', path: '/accounts/{account_id}/browser-rendering/devtools/browser' },
    'postDevtoolsAcquire: required and optional params',
    async () => {
      const brapi = await client.brapi.postDevtoolsAcquire('accountId', {
        keep_alive: 60000,
        lab: false,
        targets: false,
        liveViewUrlExpiresInMs: 300000,
        recording: false,
        guardrails: {
          allowedDomainSets: [''],
          allowedDomains: [''],
        },
      });
    },
  );
  smokeCase(
    'brapi.deleteDevtoolsBrowserDelete:single',
    {
      operation: 'deleteDevtoolsBrowserDelete',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}',
    },
    'deleteDevtoolsBrowserDelete',
    async () => {
      const brapi = await client.brapi.deleteDevtoolsBrowserDelete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'brapi.retrieveDevtoolsBrowser:required',
    {
      operation: 'retrieveDevtoolsBrowser',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}',
    },
    'retrieveDevtoolsBrowser: only required params',
    async () => {
      const socket = client.brapi.retrieveDevtoolsBrowser('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        keep_alive: 60000,
        lab: false,
        recording: false,
      });
      try {
        // Stop at the first proof a side works: the server accepted the upgrade (`open`) or sent a
        // payload (`message`/`raw`). Leaving the socket open would keep the worker alive.
        for await (const message of socket) {
          if (message.type === 'open' || message.type === 'message' || message.type === 'raw') break;
        }
      } finally {
        socket.close();
      }
    },
  );
  smokeCase(
    'brapi.retrieveDevtoolsBrowser:all',
    {
      operation: 'retrieveDevtoolsBrowser',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}',
    },
    'retrieveDevtoolsBrowser: required and optional params',
    async () => {
      const socket = client.brapi.retrieveDevtoolsBrowser('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        keep_alive: 60000,
        lab: false,
        recording: false,
        'cf-brapi-guardrails': 'eyJtb2RlIjoicmVhZG9ubHkifQ',
      });
      try {
        // Stop at the first proof a side works: the server accepted the upgrade (`open`) or sent a
        // payload (`message`/`raw`). Leaving the socket open would keep the worker alive.
        for await (const message of socket) {
          if (message.type === 'open' || message.type === 'message' || message.type === 'raw') break;
        }
      } finally {
        socket.close();
      }
    },
  );
  smokeCase(
    'brapi.listDevtoolsJson:single',
    {
      operation: 'listDevtoolsJson',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/json',
    },
    'listDevtoolsJson',
    async () => {
      const brapi = await client.brapi.listDevtoolsJson('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        liveViewUrlExpiresInMs: 300000,
      });
    },
  );
  smokeCase(
    'brapi.retrieveDevtoolsJsonActivate:single',
    {
      operation: 'retrieveDevtoolsJsonActivate',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/json/activate/{target_id}',
    },
    'retrieveDevtoolsJsonActivate',
    async () => {
      const brapi = await client.brapi.retrieveDevtoolsJsonActivate('targetId', {
        session_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'brapi.retrieveDevtoolsJsonClose:single',
    {
      operation: 'retrieveDevtoolsJsonClose',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/json/close/{target_id}',
    },
    'retrieveDevtoolsJsonClose',
    async () => {
      const brapi = await client.brapi.retrieveDevtoolsJsonClose('targetId', {
        session_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'brapi.listDevtoolsJsonList:single',
    {
      operation: 'listDevtoolsJsonList',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/json/list',
    },
    'listDevtoolsJsonList',
    async () => {
      const brapi = await client.brapi.listDevtoolsJsonList('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        liveViewUrlExpiresInMs: 300000,
      });
    },
  );
  smokeCase(
    'brapi.retrieveDevtoolsJsonTarget:single',
    {
      operation: 'retrieveDevtoolsJsonTarget',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/json/list/{target_id}',
    },
    'retrieveDevtoolsJsonTarget',
    async () => {
      const brapi = await client.brapi.retrieveDevtoolsJsonTarget('targetId', {
        account_id: 'accountId',
        session_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'brapi.putDevtoolsJsonNew:required',
    {
      operation: 'putDevtoolsJsonNew',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/json/new',
    },
    'putDevtoolsJsonNew: only required params',
    async () => {
      const brapi = await client.brapi.putDevtoolsJsonNew('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        liveViewUrlExpiresInMs: 300000,
      });
    },
  );
  smokeCase(
    'brapi.putDevtoolsJsonNew:all',
    {
      operation: 'putDevtoolsJsonNew',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/json/new',
    },
    'putDevtoolsJsonNew: required and optional params',
    async () => {
      const brapi = await client.brapi.putDevtoolsJsonNew('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        url: 'https://example.com',
        liveViewUrlExpiresInMs: 300000,
      });
    },
  );
  smokeCase(
    'brapi.listDevtoolsJsonProtocol:single',
    {
      operation: 'listDevtoolsJsonProtocol',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/json/protocol',
    },
    'listDevtoolsJsonProtocol',
    async () => {
      const brapi = await client.brapi.listDevtoolsJsonProtocol('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'brapi.listDevtoolsJsonVersion:single',
    {
      operation: 'listDevtoolsJsonVersion',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/json/version',
    },
    'listDevtoolsJsonVersion',
    async () => {
      const brapi = await client.brapi.listDevtoolsJsonVersion('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'brapi.postDevtoolsLiveView:required',
    {
      operation: 'postDevtoolsLiveView',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/live_view',
    },
    'postDevtoolsLiveView: only required params',
    async () => {
      const brapi = await client.brapi.postDevtoolsLiveView('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        expiresInMs: 300000,
        mode: 'devtools',
      });
    },
  );
  smokeCase(
    'brapi.postDevtoolsLiveView:all',
    {
      operation: 'postDevtoolsLiveView',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/live_view',
    },
    'postDevtoolsLiveView: required and optional params',
    async () => {
      const brapi = await client.brapi.postDevtoolsLiveView('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        expiresInMs: 300000,
        guardrails: {
          mode: 'readonly',
        },
        mode: 'devtools',
        targetId: '',
      });
    },
  );
  smokeCase(
    'brapi.retrieveDevtoolsPage:required',
    {
      operation: 'retrieveDevtoolsPage',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/page/{target_id}',
    },
    'retrieveDevtoolsPage: only required params',
    async () => {
      const socket = client.brapi.retrieveDevtoolsPage('targetId', {
        account_id: 'accountId',
        session_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
      try {
        // Stop at the first proof a side works: the server accepted the upgrade (`open`) or sent a
        // payload (`message`/`raw`). Leaving the socket open would keep the worker alive.
        for await (const message of socket) {
          if (message.type === 'open' || message.type === 'message' || message.type === 'raw') break;
        }
      } finally {
        socket.close();
      }
    },
  );
  smokeCase(
    'brapi.retrieveDevtoolsPage:all',
    {
      operation: 'retrieveDevtoolsPage',
      path: '/accounts/{account_id}/browser-rendering/devtools/browser/{session_id}/page/{target_id}',
    },
    'retrieveDevtoolsPage: required and optional params',
    async () => {
      const socket = client.brapi.retrieveDevtoolsPage('targetId', {
        account_id: 'accountId',
        session_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        'cf-brapi-guardrails': 'eyJtb2RlIjoicmVhZG9ubHkifQ',
      });
      try {
        // Stop at the first proof a side works: the server accepted the upgrade (`open`) or sent a
        // payload (`message`/`raw`). Leaving the socket open would keep the worker alive.
        for await (const message of socket) {
          if (message.type === 'open' || message.type === 'message' || message.type === 'raw') break;
        }
      } finally {
        socket.close();
      }
    },
  );
  smokeCase(
    'brapi.listDevtoolsSessionList:single',
    {
      operation: 'listDevtoolsSessionList',
      path: '/accounts/{account_id}/browser-rendering/devtools/session',
    },
    'listDevtoolsSessionList',
    async () => {
      const brapi = await client.brapi.listDevtoolsSessionList('accountId', {
        limit: 200,
        offset: 0,
      });
    },
  );
  smokeCase(
    'brapi.retrieveDevtoolsSessionDetails:single',
    {
      operation: 'retrieveDevtoolsSessionDetails',
      path: '/accounts/{account_id}/browser-rendering/devtools/session/{session_id}',
    },
    'retrieveDevtoolsSessionDetails',
    async () => {
      const brapi = await client.brapi.retrieveDevtoolsSessionDetails(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: 'accountId',
        },
      );
    },
  );
  smokeCase(
    'brapi.postJson:required',
    { operation: 'postJson', path: '/accounts/{account_id}/browser-rendering/json' },
    'postJson: only required params',
    async () => {
      const brapi = await client.brapi.postJson('accountId', {
        cacheTTL: 5,
        gotoOptions: {},
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
      });
    },
  );
  smokeCase(
    'brapi.postJson:all',
    { operation: 'postJson', path: '/accounts/{account_id}/browser-rendering/json' },
    'postJson: required and optional params',
    async () => {
      const brapi = await client.brapi.postJson('accountId', {
        cacheTTL: 5,
        actionTimeout: 0,
        addScriptTag: [{}],
        addStyleTag: [{}],
        allowRequestPattern: [''],
        allowResourceTypes: ['document'],
        authenticate: {
          password: 'x',
          username: 'x',
        },
        bestAttempt: false,
        cookies: [
          {
            name: '',
            value: '',
          },
        ],
        custom_ai: [
          {
            model: '',
          },
        ],
        emulateMediaType: '',
        gotoOptions: {},
        html: '<h1>Hello World!</h1>',
        prompt: '',
        rejectRequestPattern: [''],
        rejectResourceTypes: ['document'],
        response_format: {
          json_schema: {},
          type: '',
        },
        setExtraHTTPHeaders: {},
        setJavaScriptEnabled: false,
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        waitForSelector: {
          hidden: true,
          selector: '',
          timeout: 0,
          visible: true,
        },
        waitForTimeout: 0,
      });
    },
  );
  smokeCase(
    'brapi.postLinks:required',
    { operation: 'postLinks', path: '/accounts/{account_id}/browser-rendering/links' },
    'postLinks: only required params',
    async () => {
      const brapi = await client.brapi.postLinks('accountId', {
        cacheTTL: 5,
        excludeExternalLinks: false,
        gotoOptions: {},
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        visibleLinksOnly: false,
      });
    },
  );
  smokeCase(
    'brapi.postLinks:all',
    { operation: 'postLinks', path: '/accounts/{account_id}/browser-rendering/links' },
    'postLinks: required and optional params',
    async () => {
      const brapi = await client.brapi.postLinks('accountId', {
        cacheTTL: 5,
        actionTimeout: 0,
        addScriptTag: [{}],
        addStyleTag: [{}],
        allowRequestPattern: [''],
        allowResourceTypes: ['document'],
        authenticate: {
          password: 'x',
          username: 'x',
        },
        bestAttempt: false,
        cookies: [
          {
            name: '',
            value: '',
          },
        ],
        emulateMediaType: '',
        excludeExternalLinks: false,
        gotoOptions: {},
        html: '<h1>Hello World!</h1>',
        rejectRequestPattern: [''],
        rejectResourceTypes: ['document'],
        setExtraHTTPHeaders: {},
        setJavaScriptEnabled: false,
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        visibleLinksOnly: false,
        waitForSelector: {
          hidden: true,
          selector: '',
          timeout: 0,
          visible: true,
        },
        waitForTimeout: 0,
      });
    },
  );
  smokeCase(
    'brapi.postMarkdown:required',
    { operation: 'postMarkdown', path: '/accounts/{account_id}/browser-rendering/markdown' },
    'postMarkdown: only required params',
    async () => {
      const brapi = await client.brapi.postMarkdown('accountId', {
        cacheTTL: 5,
        gotoOptions: {},
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
      });
    },
  );
  smokeCase(
    'brapi.postMarkdown:all',
    { operation: 'postMarkdown', path: '/accounts/{account_id}/browser-rendering/markdown' },
    'postMarkdown: required and optional params',
    async () => {
      const brapi = await client.brapi.postMarkdown('accountId', {
        cacheTTL: 5,
        actionTimeout: 0,
        addScriptTag: [{}],
        addStyleTag: [{}],
        allowRequestPattern: [''],
        allowResourceTypes: ['document'],
        authenticate: {
          password: 'x',
          username: 'x',
        },
        bestAttempt: false,
        cookies: [
          {
            name: '',
            value: '',
          },
        ],
        emulateMediaType: '',
        gotoOptions: {},
        html: '<h1>Hello World!</h1>',
        rejectRequestPattern: [''],
        rejectResourceTypes: ['document'],
        setExtraHTTPHeaders: {},
        setJavaScriptEnabled: false,
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        waitForSelector: {
          hidden: true,
          selector: '',
          timeout: 0,
          visible: true,
        },
        waitForTimeout: 0,
      });
    },
  );
  smokeCase(
    'brapi.postPdf:required',
    { operation: 'postPdf', path: '/accounts/{account_id}/browser-rendering/pdf' },
    'postPdf: only required params',
    async () => {
      const response = await client.brapi.postPdf('accountId', {
        cacheTTL: 5,
        gotoOptions: {},
        pdfOptions: {},
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
      });
    },
  );
  smokeCase(
    'brapi.postPdf:all',
    { operation: 'postPdf', path: '/accounts/{account_id}/browser-rendering/pdf' },
    'postPdf: required and optional params',
    async () => {
      const response = await client.brapi.postPdf('accountId', {
        cacheTTL: 5,
        actionTimeout: 0,
        addScriptTag: [{}],
        addStyleTag: [{}],
        allowRequestPattern: [''],
        allowResourceTypes: ['document'],
        authenticate: {
          password: 'x',
          username: 'x',
        },
        bestAttempt: false,
        cookies: [
          {
            name: '',
            value: '',
          },
        ],
        emulateMediaType: '',
        gotoOptions: {},
        html: '<h1>Hello World!</h1>',
        pdfOptions: {},
        rejectRequestPattern: [''],
        rejectResourceTypes: ['document'],
        setExtraHTTPHeaders: {},
        setJavaScriptEnabled: false,
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        waitForSelector: {
          hidden: true,
          selector: '',
          timeout: 0,
          visible: true,
        },
        waitForTimeout: 0,
      });
    },
  );
  smokeCase(
    'brapi.postScrape:required',
    { operation: 'postScrape', path: '/accounts/{account_id}/browser-rendering/scrape' },
    'postScrape: only required params',
    async () => {
      const brapi = await client.brapi.postScrape('accountId', {
        cacheTTL: 5,
        elements: [{ selector: 'h1' }],
        gotoOptions: {},
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
      });
    },
  );
  smokeCase(
    'brapi.postScrape:all',
    { operation: 'postScrape', path: '/accounts/{account_id}/browser-rendering/scrape' },
    'postScrape: required and optional params',
    async () => {
      const brapi = await client.brapi.postScrape('accountId', {
        cacheTTL: 5,
        actionTimeout: 0,
        addScriptTag: [{}],
        addStyleTag: [{}],
        allowRequestPattern: [''],
        allowResourceTypes: ['document'],
        authenticate: {
          password: 'x',
          username: 'x',
        },
        bestAttempt: false,
        cookies: [
          {
            name: '',
            value: '',
          },
        ],
        elements: [{ selector: 'h1' }],
        emulateMediaType: '',
        gotoOptions: {},
        html: '<h1>Hello World!</h1>',
        rejectRequestPattern: [''],
        rejectResourceTypes: ['document'],
        setExtraHTTPHeaders: {},
        setJavaScriptEnabled: false,
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        waitForSelector: {
          hidden: true,
          selector: '',
          timeout: 0,
          visible: true,
        },
        waitForTimeout: 0,
      });
    },
  );
  smokeCase(
    'brapi.postScreenshot:required',
    { operation: 'postScreenshot', path: '/accounts/{account_id}/browser-rendering/screenshot' },
    'postScreenshot: only required params',
    async () => {
      const brapi = await client.brapi.postScreenshot('accountId', {
        cacheTTL: 5,
        gotoOptions: {},
        screenshotOptions: {},
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
      });
    },
  );
  smokeCase(
    'brapi.postScreenshot:all',
    { operation: 'postScreenshot', path: '/accounts/{account_id}/browser-rendering/screenshot' },
    'postScreenshot: required and optional params',
    async () => {
      const brapi = await client.brapi.postScreenshot('accountId', {
        cacheTTL: 5,
        actionTimeout: 0,
        addScriptTag: [{}],
        addStyleTag: [{}],
        allowRequestPattern: [''],
        allowResourceTypes: ['document'],
        authenticate: {
          password: 'x',
          username: 'x',
        },
        bestAttempt: false,
        cookies: [
          {
            name: '',
            value: '',
          },
        ],
        emulateMediaType: '',
        gotoOptions: {},
        html: '<h1>Hello World!</h1>',
        rejectRequestPattern: [''],
        rejectResourceTypes: ['document'],
        screenshotOptions: {},
        scrollPage: false,
        selector: '',
        setExtraHTTPHeaders: {},
        setJavaScriptEnabled: false,
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        waitForSelector: {
          hidden: true,
          selector: '',
          timeout: 0,
          visible: true,
        },
        waitForTimeout: 0,
      });
    },
  );
  smokeCase(
    'brapi.postSnapshot:required',
    { operation: 'postSnapshot', path: '/accounts/{account_id}/browser-rendering/snapshot' },
    'postSnapshot: only required params',
    async () => {
      const brapi = await client.brapi.postSnapshot('accountId', {
        cacheTTL: 5,
        formats: ['content', 'screenshot'],
        gotoOptions: {},
        screenshotOptions: {},
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
      });
    },
  );
  smokeCase(
    'brapi.postSnapshot:all',
    { operation: 'postSnapshot', path: '/accounts/{account_id}/browser-rendering/snapshot' },
    'postSnapshot: required and optional params',
    async () => {
      const brapi = await client.brapi.postSnapshot('accountId', {
        cacheTTL: 5,
        actionTimeout: 0,
        addScriptTag: [{}],
        addStyleTag: [{}],
        allowRequestPattern: [''],
        allowResourceTypes: ['document'],
        authenticate: {
          password: 'x',
          username: 'x',
        },
        bestAttempt: false,
        cookies: [
          {
            name: '',
            value: '',
          },
        ],
        emulateMediaType: '',
        formats: ['content', 'screenshot'],
        gotoOptions: {},
        html: '<h1>Hello World!</h1>',
        rejectRequestPattern: [''],
        rejectResourceTypes: ['document'],
        screenshotOptions: {},
        setExtraHTTPHeaders: {},
        setJavaScriptEnabled: false,
        url: 'https://www.example.com/',
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36',
        viewport: { height: 1080, width: 1920 },
        waitForSelector: {
          hidden: true,
          selector: '',
          timeout: 0,
          visible: true,
        },
        waitForTimeout: 0,
      });
    },
  );
});
