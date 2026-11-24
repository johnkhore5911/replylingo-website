import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { checkAdminSession, logoutAdmin } from "@/lib/admin.functions";
import { AdminSection } from "@/components/admin/AdminPrimitives";
import { SupportInbox } from "@/components/admin/SupportInbox";

export const Route = createFileRoute("/admin/support")({
  head: () => ({
    meta: [
      { title: "Support inbox — ReplyLingo Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  beforeLoad: async () => {
    const { authenticated } = await checkAdminSession();
    if (!authenticated) {
      throw redirect({ to: "/admin" });
    }
  },
  component: SupportPage,
});

function SupportPage() {
  const navigate = useNavigate();

  async function handleLogout() {
    await logoutAdmin();
    await navigate({ to: "/admin" });
  }

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              ReplyLingo Support
            </h1>
            <p className="text-xs text-muted-foreground">
              Messages from Settings &gt; Help &amp; feedback. Deleted automatically after 12 months.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to="/admin/analytics">
                <ArrowLeft className="h-4 w-4" />
                Analytics
              </Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Log out
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-6">
        <AdminSection
          title="Inbox"
          description="Reply to users in their own language. Each reply sends them a push notification."
        >
          <SupportInbox />
        </AdminSection>
      </main>
    </div>
  );
}
