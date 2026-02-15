/* ──────────────────────────────────────────────
 * Auth types — matches actual Kal AI API payloads
 * ────────────────────────────────────────────── */

/** User object returned by the API */
export interface ApiUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  mobileNo: string;
  officeNo: string;
  address: string;
  companyName: string;
  isActive: boolean;
  status: string;
  isVerified: boolean;
  roleId: number;
  createdAt: string;
  updatedAt: string;
  role: {
    roleType: string;
    isActive: boolean;
  };
}

/** Quota entry returned with sign-in */
export interface UserQuota {
  quotaType: string;
  totalQuota: number;
  usedQuota: number;
  remainingQuota: number;
}

/** POST /auth/signin — success response */
export interface SignInApiResponse {
  statusCode: number;
  message: string;
  data: {
    access_token: string;
    refresh_token: string;
    user: ApiUser;
    userQuota: UserQuota[];
  };
}

/** POST /auth/signup — success response (assumed same wrapper) */
export interface SignUpApiResponse {
  statusCode: number;
  message: string;
  data: {
    access_token: string;
    refresh_token: string;
    user: ApiUser;
    userQuota: UserQuota[];
  };
}

/** Payload sent on sign-up */
export interface SignupPayload {
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  mobileNo?: string;
  password: string;
  termsVersion: string;
}

/** Minimal user stored in next-auth session / JWT */
export interface SessionUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  companyName: string;
  accessToken: string;
  refreshToken: string;
}

/** API error response */
export interface ApiErrorResponse {
  statusCode: number;
  message: string;
  error?: string;
  details?: Array<{ field: string; message: string }>;
}
