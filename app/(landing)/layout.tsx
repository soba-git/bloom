import Link from "next/link";
import Button from "@/components/ui/button";
import { SignInButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";

type Props = {
  children: React.ReactNode;
};

const LandingLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="w-full">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-semibold tracking-tight">
            Bloom
          </Link>

          <SignInButton mode="modal" forceRedirectUrl="/dashboard" signUpForceRedirectUrl="/dashboard">
            <Button variant="outline" size="md" className="flex items-center gap-2">
              <span className="leading-none">Sign in</span>
              <ArrowRight size={16} strokeWidth={1} className="align-middle" />
            </Button>
          </SignInButton>
        </div>
      </header>


      {/* Page content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
};

export default LandingLayout;
