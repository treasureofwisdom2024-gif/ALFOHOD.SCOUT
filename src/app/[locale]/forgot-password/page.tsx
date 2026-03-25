import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ForgotPasswordPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md space-y-8 bg-card p-10 rounded-3xl border shadow-xl">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-primary">Reset Password</h1>
            <p className="mt-2 text-muted-foreground text-sm">
              Enter your email and we&apos;ll send you a recovery link.
            </p>
          </div>
          <form className="mt-8 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Email address</label>
                <input
                  type="email"
                  required
                  className="w-full bg-muted/50 border rounded-xl px-4 py-3 mt-1 focus:ring-2 focus:ring-primary outline-none transition-all"
                />
              </div>
            </div>
            <Button className="w-full py-6 rounded-xl font-bold">
              Send Reset Link
            </Button>
          </form>
          <div className="text-center text-sm">
            <Link
              href="/login"
              className="font-medium text-primary hover:underline"
            >
              Back to Sign In
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
