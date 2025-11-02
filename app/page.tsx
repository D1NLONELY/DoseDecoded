import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 p-4">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg p-8 relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="h-8 w-full max-w-xl bg-gray-100 rounded-full mx-4 flex items-center justify-center">
            <span className="text-gray-500 text-sm">DoseDecoded</span>
          </div>
          <div className="w-6"></div>
        </div>

        <div className="flex flex-col items-center justify-center py-16">
          <h1 className="text-5xl font-bold text-blue-700 mb-8">DoseDecoded</h1>
          <p className="text-gray-600 mb-12 text-center max-w-lg">
            Explore and understand medication side effects through comprehensive data analysis.
          </p>
          <Link
            href="/search"
            className="px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
        </div>

        <div className="absolute bottom-2 right-4">
          <p className="text-xs text-red-600">
            This is not a medically verified website. Do not use for medical decisions.
          </p>
        </div>
      </div>
    </div>
  )
}
