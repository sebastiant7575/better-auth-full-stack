import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const { data: session } = authClient.useSession();
  const [jwt, setJwt] = useState<string | null>(null);
  const [jwtLoading, setJwtLoading] = useState(false);

  const fetchToken = async () => {
    setJwtLoading(true);
    try {
      const { data } = await authClient.token();
      setJwt(data?.token ?? null);
    } catch {
      setJwt(null);
    }
    setJwtLoading(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="rounded border border-gray-200 bg-white p-6 mb-6">
        <h2 className="text-lg font-semibold mb-3">User Info</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="font-medium text-gray-500 w-20">Name:</dt>
            <dd>{session?.user?.name}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-gray-500 w-20">Email:</dt>
            <dd>{session?.user?.email}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-medium text-gray-500 w-20">ID:</dt>
            <dd className="font-mono text-xs">{session?.user?.id}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold mb-3">JWT Token</h2>
        <button
          onClick={fetchToken}
          disabled={jwtLoading}
          className="rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800 disabled:opacity-50 mb-3"
        >
          {jwtLoading ? "Fetching..." : "Get JWT Token"}
        </button>
        {jwt && (
          <pre className="mt-2 overflow-x-auto rounded bg-gray-100 p-3 text-xs break-all whitespace-pre-wrap">
            {jwt}
          </pre>
        )}
      </div>
    </div>
  );
}
