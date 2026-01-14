import { SignupForm } from '@/components/auth/signup-form';
import { Logo } from '@/components/shared/logo';

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-center">
            <Logo />
        </div>
        <SignupForm />
      </div>
    </div>
  );
}
