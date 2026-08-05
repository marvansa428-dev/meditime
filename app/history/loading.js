export default function Loading() {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <div className="w-64 bg-white border-r border-slate-200 p-4 animate-pulse">
        <div className="h-10 bg-slate-100 rounded-lg mb-6"></div>
        <div className="space-y-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-9 bg-slate-100 rounded-lg"></div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="h-4 w-32 bg-slate-100 rounded animate-pulse"></div>
          <div className="h-9 w-9 bg-slate-100 rounded-full animate-pulse"></div>
        </div>

        <div className="flex-1 p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-20 bg-slate-100 rounded-xl animate-pulse"></div>
            <div className="h-20 bg-slate-100 rounded-xl animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-64 bg-slate-100 rounded-2xl animate-pulse"></div>
            <div className="h-64 bg-slate-100 rounded-2xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}