import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function ProductNotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
      <p className="text-gray-600 mb-8 text-lg">
        The product you're looking for doesn't exist.
      </p>
      <Link
        href="/products"
        className="inline-flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Products</span>
      </Link>
    </div>
  )
}

