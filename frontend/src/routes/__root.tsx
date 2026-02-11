import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { authClient } from "~/lib/auth-client";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const { data: session } = authClient.useSession();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="mx-auto max-w-4xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-gray-900">
            DIY Full Stack
          </Link>
          <div className="flex items-center gap-4">
            {session?.user ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-gray-700 hover:text-gray-900"
                >
                  Dashboard
                </Link>
                <Link
                  to="/notes"
                  className="text-gray-700 hover:text-gray-900"
                >
                  Notes
                </Link>
                <button
                  onClick={async () => {
                    await authClient.signOut();
                    window.location.href = "/";
                  }}
                  className="text-sm text-red-600 hover:text-red-800 cursor-pointer"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-gray-900">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
