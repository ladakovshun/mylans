import { AuthForm } from './_components/auth-form';

export default function AuthenticationPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12 flex justify-center items-center min-h-[calc(100vh-14rem)]">
      <div className="w-full max-w-md">
        <AuthForm />
      </div>
    </div>
  );
}
