import Link from "next/link"
import { getSideEffects } from "@/lib/medicine-data"
import { Suspense } from "react"

// Loading component
function LoadingResults() {
  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-blue-700">Loading side effects...</h1>
        <Link href="/search" className="text-blue-600 hover:underline">
          New Search
        </Link>
      </div>

      <div className="space-y-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="p-4 border border-gray-200 rounded-lg animate-pulse">
            <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-100 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Results component
async function ResultsContent({ medicine }: { medicine: string }) {
  const sideEffects = await getSideEffects(medicine)

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-blue-700">Side Effects: {medicine}</h1>
        <Link href="/search" className="text-blue-600 hover:underline">
          New Search
        </Link>
      </div>

      {sideEffects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sideEffects.map((effect, index) => (
            <Link
              key={index}
              href={`/details/${encodeURIComponent(medicine)}/${encodeURIComponent(effect.name)}`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <div className="font-medium text-blue-700">{effect.name}</div>
              <div className="text-sm text-gray-500">Frequency: {effect.frequency}</div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-600">No side effects found for this medication.</p>
          <p className="text-sm text-gray-500 mt-2">Try another search or check the spelling.</p>
        </div>
      )}

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-medium text-blue-700 mb-2">About this data</h3>
        <p className="text-sm text-gray-600">
          This information is compiled from our database and may not be complete. Always consult with a healthcare
          professional for medical advice.
        </p>
      </div>
    </div>
  )
}

export default function ResultsPage({ params }: { params: { medicine: string } }) {
  const medicine = decodeURIComponent(params.medicine)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 p-4">
      <div className="w-full max-w-4xl bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="h-8 w-full max-w-xl bg-gray-100 rounded-full mx-4 flex items-center justify-center">
            <span className="text-gray-500 text-sm">DoseDecoded - Results for {medicine}</span>
          </div>
          <div className="w-6"></div>
        </div>

        <Suspense fallback={<LoadingResults />}>
          <ResultsContent medicine={medicine} />
        </Suspense>
      </div>
    </div>
  )
}
