import Link from "next/link"
import { getSideEffectDetails } from "@/lib/medicine-data"
import { Suspense } from "react"

// Loading component
function LoadingDetails() {
  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="h-7 bg-gray-200 rounded w-48 mb-2"></div>
          <div className="h-5 bg-gray-100 rounded w-32"></div>
        </div>
        <div className="h-5 bg-gray-200 rounded w-32"></div>
      </div>

      <div className="bg-blue-50 p-6 rounded-lg mb-6">
        <div className="h-6 bg-gray-200 rounded w-40 mb-4"></div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>

      <div className="mb-6">
        <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="border-l-4 border-blue-500 pl-4 py-2">
              <div className="h-5 bg-gray-200 rounded w-40 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-full mb-1"></div>
              <div className="h-3 bg-gray-100 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Details content component
async function DetailsContent({
  medicine,
  effect,
}: {
  medicine: string
  effect: string
}) {
  const details = await getSideEffectDetails(medicine, effect)

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-blue-700">{effect}</h1>
          <p className="text-gray-600">Side effect of {medicine}</p>
        </div>
        <Link href={`/results/${encodeURIComponent(medicine)}`} className="text-blue-600 hover:underline">
          Back to Side Effects
        </Link>
      </div>

      <div className="bg-blue-50 p-6 rounded-lg mb-6">
        <h2 className="text-xl font-semibold text-blue-800 mb-4">Overview</h2>
        <p className="text-gray-700">{details.description}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-blue-800 mb-4">Research Statistics</h2>

        <div className="space-y-4">
          {details.statistics.map((stat, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
              <div className="font-medium">{stat.title}</div>
              <div className="text-gray-600">{stat.value}</div>
              {stat.source && <div className="text-sm text-gray-500">Source: {stat.source}</div>}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-red-50 p-4 rounded-lg border border-red-200">
        <p className="text-sm text-red-600">
          This information is for educational purposes only. Always consult with a healthcare professional before making
          any decisions about your medication.
        </p>
      </div>
    </div>
  )
}

export default function DetailsPage({
  params,
}: {
  params: { medicine: string; effect: string }
}) {
  const medicine = decodeURIComponent(params.medicine)
  const effect = decodeURIComponent(params.effect)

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
            <span className="text-gray-500 text-sm">DoseDecoded - {effect} details</span>
          </div>
          <div className="w-6"></div>
        </div>

        <Suspense fallback={<LoadingDetails />}>
          <DetailsContent medicine={medicine} effect={effect} />
        </Suspense>
      </div>
    </div>
  )
}
