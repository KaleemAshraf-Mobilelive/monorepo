import { Logo } from '@shared/components/layout/Logo';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="px-8 py-8">
        <Logo />
      </header>
      <main className="flex flex-1 items-start justify-center px-4">{children}</main>
    </div>
  );
}
