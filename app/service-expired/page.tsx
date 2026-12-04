import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Service Temporarily Unavailable',
  robots: { index: false, follow: false },
}

export default function ServiceExpiredPage() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center bg-slate-50 px-4 py-16">
      <div className="max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="font-display text-2xl font-bold text-slate-900">Service Temporarily Unavailable</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          This website is currently undergoing scheduled account maintenance. Please check back shortly.
        </p>
        <div className="mt-6">
          <a
            href="/admin/login"
            className="inline-flex items-center justify-center rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Administrator Sign In
          </a>
        </div>
      </div>
    </div>
  )
}
