import { Users, Award, Heart, Globe } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-6">About ShopHub</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're on a mission to bring you the best products at the best prices,
          with exceptional customer service every step of the way.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              Founded in 2020, ShopHub started as a small online store with a big dream:
              to make quality products accessible to everyone. What began as a passion
              project has grown into a trusted e-commerce platform serving thousands of
              customers worldwide.
            </p>
            <p>
              We believe that shopping should be simple, enjoyable, and stress-free.
              That's why we've built our platform with you in mind, focusing on
              user experience, product quality, and customer satisfaction.
            </p>
            <p>
              Today, we offer a curated selection of products across multiple
              categories, from electronics to fashion, home goods to sports equipment.
              Each product is carefully selected to meet our high standards for quality
              and value.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">Our Values</h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-primary-100 p-3 rounded-lg">
                <Heart className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Customer First</h3>
                <p className="text-gray-600">
                  Your satisfaction is our top priority. We go above and beyond to
                  ensure you have the best shopping experience.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-primary-100 p-3 rounded-lg">
                <Award className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Quality Assurance</h3>
                <p className="text-gray-600">
                  We only offer products that meet our strict quality standards.
                  Every item is tested and verified before it reaches you.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-primary-100 p-3 rounded-lg">
                <Globe className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Sustainability</h3>
                <p className="text-gray-600">
                  We're committed to sustainable practices and reducing our
                  environmental impact through responsible sourcing and packaging.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-primary-100 p-3 rounded-lg">
                <Users className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Community</h3>
                <p className="text-gray-600">
                  We believe in building a community of happy customers and
                  supporting local businesses whenever possible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Join Our Journey</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          We're always looking to improve and expand. If you have suggestions,
          feedback, or want to partner with us, we'd love to hear from you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contact"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
          >
            Contact Us
          </a>
          <a
            href="/products"
            className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-3 rounded-lg hover:bg-primary-50 transition-colors font-semibold"
          >
            Shop Now
          </a>
        </div>
      </div>
    </div>
  )
}

