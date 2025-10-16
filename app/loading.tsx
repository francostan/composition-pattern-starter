export default function Loading() {
  return (
    <div className="container mx-auto max-w-6xl px-6 py-20">
      <div className="animate-pulse space-y-8">
        <div className="h-12 bg-muted rounded w-1/3 mx-auto" />
        <div className="h-6 bg-muted rounded w-1/2 mx-auto" />
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="h-64 bg-muted rounded" />
          <div className="h-64 bg-muted rounded" />
          <div className="h-64 bg-muted rounded" />
        </div>
      </div>
    </div>
  );
}
