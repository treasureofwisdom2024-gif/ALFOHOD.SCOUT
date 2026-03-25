import { setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function LoginPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md space-y-8 bg-card p-10 rounded-3xl border shadow-xl">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-primary">Sign In</h1>
            <p className="mt-2 text-muted-foreground text-sm italic">
              Welcome back to the troop.
            </p>
          </div>
          <form className="mt-8 space-y-6">
            <div className="rounded-md shadow-sm space-y-4">
              <div>
                <label className="text-sm font-medium">Email address</label>
                <input
                  type="email"
                  required
                  className="w-full bg-muted/50 border rounded-xl px-4 py-3 mt-1 focus:ring-2 focus:ring-primary outline-none transition-all"
                />
              </div>
              <div>
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Password</label>
                  <Link
                    href="/forgot-password"
                    className="text-xs text-primary hover:underline"
                  >
                    Forgot?
                  </Link>
                </div>
                <input
                  type="password"
                  required
                  className="w-full bg-muted/50 border rounded-xl px-4 py-3 mt-1 focus:ring-2 focus:ring-primary outline-none transition-all"
                />
              </div>
            </div>

            <Button className="w-full py-6 rounded-xl font-bold">
              Sign In
            </Button>
          </form>
          <div className="text-center text-sm">
            <span className="text-muted-foreground">
              Don&apos;t have an account?{" "}
            </span>
            <Link
              href="/contact"
              className="font-medium text-primary hover:underline"
            >
              Contact us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
