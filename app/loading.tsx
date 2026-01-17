export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-dark"></div>
        <p className="mt-4 text-dark font-medium">Loading...</p>
      </div>
    </div>
  );
}
