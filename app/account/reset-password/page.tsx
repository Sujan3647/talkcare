import AuthLayout from '../../../components/auth/AuthLayout';
import ResetPasswordForm from '../../../components/account/ResetPasswordForm';

export const metadata = { title: 'Choose a new password', robots: { index: false } };

export default function Page() {
  return (
    <AuthLayout>
      <ResetPasswordForm />
    </AuthLayout>
  );
}
