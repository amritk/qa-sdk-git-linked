// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource zeroTrustOrganization', () => {
  smokeCase(
    'zeroTrustOrganization.listYour:single',
    { operation: 'listYour', path: '/accounts/{account_id}/access/organizations' },
    'listYour',
    async () => {
      const response = await client.zeroTrustOrganization.listYour('accountId');
    },
  );
  smokeCase(
    'zeroTrustOrganization.createYour:required',
    { operation: 'createYour', path: '/accounts/{account_id}/access/organizations' },
    'createYour: only required params',
    async () => {
      const response = await client.zeroTrustOrganization.createYour('accountId', {
        auth_domain: {},
        name: {},
      });
    },
  );
  smokeCase(
    'zeroTrustOrganization.createYour:all',
    { operation: 'createYour', path: '/accounts/{account_id}/access/organizations' },
    'createYour: required and optional params',
    async () => {
      const response = await client.zeroTrustOrganization.createYour('accountId', {
        allow_authenticate_via_warp: {},
        auth_domain: {},
        auto_redirect_to_identity: {},
        deny_unmatched_requests: {},
        deny_unmatched_requests_exempted_zone_names: {},
        is_ui_read_only: {},
        login_design: {},
        mfa_config: {},
        mfa_piv_key_requirements: {},
        mfa_required_for_all_apps: {},
        name: {},
        session_duration: {},
        ui_read_only_toggle_reason: {},
        user_seat_expiration_inactive_time: {},
        warp_auth_non_browser_401: {},
        warp_auth_session_duration: {},
      });
    },
  );
  smokeCase(
    'zeroTrustOrganization.updateYour:required',
    { operation: 'updateYour', path: '/accounts/{account_id}/access/organizations' },
    'updateYour: only required params',
    async () => {
      const response = await client.zeroTrustOrganization.updateYour('accountId', {});
    },
  );
  smokeCase(
    'zeroTrustOrganization.updateYour:all',
    { operation: 'updateYour', path: '/accounts/{account_id}/access/organizations' },
    'updateYour: required and optional params',
    async () => {
      const response = await client.zeroTrustOrganization.updateYour('accountId', {
        allow_authenticate_via_warp: {},
        auth_domain: {},
        auto_redirect_to_identity: {},
        custom_pages: {},
        deny_unmatched_requests: {},
        deny_unmatched_requests_exempted_zone_names: {},
        is_ui_read_only: {},
        login_design: {},
        mfa_config: {},
        mfa_piv_key_requirements: {},
        mfa_required_for_all_apps: {},
        name: {},
        session_duration: {},
        ui_read_only_toggle_reason: {},
        user_seat_expiration_inactive_time: {},
        warp_auth_non_browser_401: {},
        warp_auth_session_duration: {},
      });
    },
  );
  smokeCase(
    'zeroTrustOrganization.listYourDohSettings:single',
    { operation: 'listYourDohSettings', path: '/accounts/{account_id}/access/organizations/doh' },
    'listYourDohSettings',
    async () => {
      const zeroTrustOrganization = await client.zeroTrustOrganization.listYourDohSettings('accountId');
    },
  );
  smokeCase(
    'zeroTrustOrganization.updateYourDohSettings:required',
    { operation: 'updateYourDohSettings', path: '/accounts/{account_id}/access/organizations/doh' },
    'updateYourDohSettings: only required params',
    async () => {
      const zeroTrustOrganization = await client.zeroTrustOrganization.updateYourDohSettings('accountId');
    },
  );
  smokeCase(
    'zeroTrustOrganization.updateYourDohSettings:all',
    { operation: 'updateYourDohSettings', path: '/accounts/{account_id}/access/organizations/doh' },
    'updateYourDohSettings: required and optional params',
    async () => {
      const zeroTrustOrganization = await client.zeroTrustOrganization.updateYourDohSettings('accountId', {
        doh_jwt_duration: {},
        service_token_id: 'f174e90a-fafe-4643-bbbc-4a0ed4fc8415',
      });
    },
  );
  smokeCase(
    'zeroTrustOrganization.revokeAllAccessTokensForAUser:required',
    {
      operation: 'revokeAllAccessTokensForAUser',
      path: '/accounts/{account_id}/access/organizations/revoke_user',
    },
    'revokeAllAccessTokensForAUser: only required params',
    async () => {
      const response = await client.zeroTrustOrganization.revokeAllAccessTokensForAUser('accountId', {
        email: 'test@example.com',
      });
    },
  );
  smokeCase(
    'zeroTrustOrganization.revokeAllAccessTokensForAUser:all',
    {
      operation: 'revokeAllAccessTokensForAUser',
      path: '/accounts/{account_id}/access/organizations/revoke_user',
    },
    'revokeAllAccessTokensForAUser: required and optional params',
    async () => {
      const response = await client.zeroTrustOrganization.revokeAllAccessTokensForAUser('accountId', {
        devices: true,
        email: 'test@example.com',
        user_uid: '699d98642c564d2e855e9661899b7252',
        warp_session_reauth: true,
      });
    },
  );
});
