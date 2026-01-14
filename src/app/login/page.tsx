import { LoginForm } from '@/components/auth/login-form';
import { Logo } from '@/components/shared/logo';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-center">
            <Logo />
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
