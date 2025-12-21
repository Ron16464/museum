export function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="mb-3">About Visual Arts Minnesota</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white p-8 md:p-12">
          <div className="prose prose-neutral max-w-none">
            <h2>Our Mission</h2>
            <p>
              Visual Arts Minnesota is dedicated to celebrating, preserving, and sharing the rich 
              visual arts heritage of the North Star State. Our digital museum provides free access 
              to a curated collection of artworks, artist profiles, and information about the 
              movements that have shaped Minnesota's creative landscape.
            </p>

            <h2>The Collection</h2>
            <p>
              Our collection spans multiple decades and diverse artistic movements, from abstract 
              expressionism to contemporary mixed-media work. Each piece has been selected for its 
              artistic merit and its contribution to understanding Minnesota's cultural identity.
            </p>

            <p>
              We feature both established and emerging artists who have made Minnesota their home, 
              exploring themes that range from the state's natural beauty to urban transformation, 
              from environmental consciousness to cultural heritage.
            </p>

            <h2>Educational Resources</h2>
            <p>
              Beyond showcasing artworks, Visual Arts Minnesota serves as an educational resource. 
              Our detailed movement pages provide historical context, our artist biographies offer 
              insights into creative processes, and our artwork descriptions help viewers develop 
              deeper appreciation for visual arts.
            </p>

            <h2>Supporting Minnesota Artists</h2>
            <p>
              We believe in the power of art to enrich communities and foster understanding. By 
              providing a platform for Minnesota artists, we aim to increase visibility for local 
              talent and contribute to the vitality of the state's arts ecosystem.
            </p>

            <h2>Looking Forward</h2>
            <p>
              Visual Arts Minnesota continues to grow and evolve. We regularly add new artworks, 
              artists, and educational content to our collection. Our goal is to become the premier 
              online destination for exploring Minnesota's visual arts heritage.
            </p>

            <div className="mt-12 pt-8 border-t border-neutral-200">
              <h3>Visit Us</h3>
              <p className="mb-0">
                Visual Arts Minnesota is a digital museum accessible to everyone, anywhere. 
                Explore our collection, discover new artists, and deepen your appreciation for 
                the visual arts that make Minnesota unique.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
