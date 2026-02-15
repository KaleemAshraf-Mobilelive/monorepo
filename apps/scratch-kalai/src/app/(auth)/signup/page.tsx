import { redirect } from 'next/navigation';
import { AUTH_ROUTES } from '@features/auth/constants/auth.constants';

export default function SignupPage() {
  redirect(AUTH_ROUTES.SIGNUP_STEP_1);
}
