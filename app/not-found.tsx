import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4">
      <div className="text-center max-w-md">
        <h1 className="text-9xl font-bold text-dark mb-4">404</h1>
        <h2 className="text-3xl font-bold text-dark mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block bg-dark text-white px-8 py-3 rounded-lg font-medium hover:opacity-80 transition-opacity"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
