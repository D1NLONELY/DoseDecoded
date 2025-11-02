"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function SearchPage() {
  const [medicine, setMedicine] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (medicine.trim()) {
      setIsSearching(true)
      router.push(`/results/${encodeURIComponent(medicine.toLowerCase())}`)
    }
  }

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
            <span className="text-gray-500 text-sm">DoseDecoded - Search</span>
          </div>
          <div className="w-6"></div>
        </div>

        <div className="flex flex-col items-center justify-center py-16">
          <h1 className="text-3xl font-bold text-blue-700 mb-8">Search Medication</h1>

          <form onSubmit={handleSearch} className="w-full max-w-md">
            <div className="flex flex-col space-y-4">
              <div className="relative">
                <input
                  type="text"
                  value={medicine}
                  onChange={(e) => setMedicine(e.target.value)}
                  placeholder="Enter medication name (e.g., ibuprofen, paracetamol)"
                  className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSearching}
                className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-400"
              >
                {isSearching ? "Searching..." : "Search"}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <Link href="/" className="text-blue-600 hover:underline">
              Back to Home
            </Link>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg max-w-md">
              <h3 className="font-medium text-blue-700 mb-2">Try these examples:</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <Link href="/results/ibuprofen" className="text-blue-600 hover:underline">
                  Ibuprofen
                </Link>
                <Link href="/results/paracetamol" className="text-blue-600 hover:underline">
                  Paracetamol
                </Link>
                <Link href="/results/aspirin" className="text-blue-600 hover:underline">
                  Aspirin
                </Link>
                <Link href="/results/amoxicillin" className="text-blue-600 hover:underline">
                  Amoxicillin
                </Link>
                <Link href="/results/panadol" className="text-blue-600 hover:underline">
                  Panadol
                </Link>
                <Link href="/results/tylenol" className="text-blue-600 hover:underline">
                  Tylenol
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
