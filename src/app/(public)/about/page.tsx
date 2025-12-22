import Image from "next/image";

export const dynamic = 'force-dynamic';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="mb-3 text-4xl font-serif text-neutral-900">About Us</h1>
          <p className="text-neutral-600 max-w-2xl text-lg">
            Preserving history, inspiring the future through the lens of technology.
          </p>
        </div>
      </div>

      {/* Mission Content */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-serif mb-6 text-neutral-900">Art is the Universal Language</h2>
              <div className="prose prose-neutral max-w-none text-lg text-neutral-700 space-y-4">
                <p>
                  The Museum Project is a digital experiment in preserving and understanding art through the lens of artificial intelligence.
                  We believe that by analyzing and categorizing art with advanced vision models, we can reveal patterns invisible to the human eye
                  and ensure accessibility for future generations.
                </p>
                <p>
                  Our collection is curated by sophisticated vision models that analyze, categorize, and describe artworks automatically.
                  We preserve not just the image, but the semantic meaning of art.
                </p>
                <blockquote className="border-l-4 border-neutral-900 pl-4 italic text-neutral-600 my-8">
                  "Every artist dips his brush in his own soul, and paints his own nature into his pictures." - Henry Ward Beecher
                </blockquote>
              </div>
            </div>
            <div className="relative aspect-square bg-neutral-100 rounded-lg overflow-hidden shadow-xl">
               <Image
                  src="/images/museum-interior.png"
                  alt="Museum Interior"
                  fill
                  className="object-cover"
               />
            </div>
          </div>
        </div>
      </div>

      {/* Info Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-neutral-100">
                <h3 className="font-serif text-xl mb-3">Opening Hours</h3>
                <p className="text-neutral-600">
                    Mon - Fri: 10:00 AM - 5:00 PM<br/>
                    Sat: 12:00 PM - 3:00 PM<br/>
                    Sun: Closed
                </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-neutral-100">
                <h3 className="font-serif text-xl mb-3">Exhibitions</h3>
                <p className="text-neutral-600">
                    Discover our curated exhibitions featuring masterpieces of the 20th century, from Modernism to Pop Art.
                </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-neutral-100">
                <h3 className="font-serif text-xl mb-3">Education</h3>
                <p className="text-neutral-600">
                    Join our expert curators for guided tours, educational workshops, and interactive sessions.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
}
