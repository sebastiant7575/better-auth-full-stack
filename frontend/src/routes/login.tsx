import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { authClient } from "~/lib/auth-client";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = await authClient.signIn.email({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      setError(error.message || "Login failed");
    } else {
      navigate({ to: "/dashboard" });
    }
  };

  const handleSocial = async (provider: "google" | "github") => {
    await authClient.signIn.social({
      provider,
      callbackURL: window.location.origin + "/dashboard",
    });
  };

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Login</h1>

      {error && (
        <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded bg-blue-600 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="flex-1 border-t border-gray-300" />
        <span className="text-sm text-gray-500">or continue with</span>
        <div className="flex-1 border-t border-gray-300" />
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => handleSocial("google")}
          className="flex-1 rounded border border-gray-300 py-2 text-sm hover:bg-gray-50"
        >
          Google
        </button>
        <button
          onClick={() => handleSocial("github")}
          className="flex-1 rounded border border-gray-300 py-2 text-sm hover:bg-gray-50"
        >
          GitHub
        </button>
      </div>
    </div>
  );
}
