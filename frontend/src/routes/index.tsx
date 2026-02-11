import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        DIY Full Stack
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        React + BetterAuth + PostgreSQL
      </p>
      <div className="flex justify-center gap-4">
        <Link
          to="/signup"
          className="rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
        >
          Get started
        </Link>
        <Link
          to="/login"
          className="rounded border border-gray-300 px-6 py-2 text-gray-700 hover:bg-gray-100"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
