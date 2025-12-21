export interface Artist {
  id: string;
  name: string;
  bio: string;
  birthYear: number;
  deathYear?: number;
  image: string;
  artworkIds: string[];
}

export interface Movement {
  id: string;
  name: string;
  period: string;
  startYear: number;
  endYear?: number;
  description: string;
  keyCharacteristics: string[];
  artworkIds: string[];
}

export interface Artwork {
  id: string;
  title: string;
  artistId: string;
  year: number;
  medium: string;
  dimensions: string;
  description: string;
  image: string;
  movementId: string;
  featured?: boolean;
}

export const artists: Artist[] = [
  {
    id: 'artist-1',
    name: 'Sophia Anderson',
    bio: 'Sophia Anderson is a Minneapolis-based painter known for her vibrant abstract expressionist works that capture the essence of Minnesota\'s changing seasons. Her bold use of color and dynamic compositions have made her a prominent figure in the regional art scene.',
    birthYear: 1978,
    image: 'artist-abstract',
    artworkIds: ['art-1', 'art-2', 'art-3']
  },
  {
    id: 'artist-2',
    name: 'Marcus Chen',
    bio: 'Marcus Chen\'s photography documents the urban transformation of St. Paul and Minneapolis. His work explores themes of community, identity, and the intersection of historical preservation with modern development.',
    birthYear: 1985,
    image: 'artist-photographer',
    artworkIds: ['art-4', 'art-5']
  },
  {
    id: 'artist-3',
    name: 'Elena Rodriguez',
    bio: 'A sculptor working primarily in steel and glass, Elena Rodriguez creates installations that reflect on environmental themes and Minnesota\'s relationship with water and natural resources.',
    birthYear: 1982,
    image: 'artist-sculptor',
    artworkIds: ['art-6', 'art-7']
  },
  {
    id: 'artist-4',
    name: 'James Olson',
    bio: 'James Olson is a third-generation Minnesota artist whose landscape paintings pay homage to the state\'s lakes, forests, and prairie lands. His realistic style captures the quiet beauty of rural Minnesota.',
    birthYear: 1965,
    image: 'artist-landscape',
    artworkIds: ['art-8', 'art-9', 'art-10']
  },
  {
    id: 'artist-5',
    name: 'Aisha Williams',
    bio: 'Mixed-media artist Aisha Williams combines textiles, painting, and found objects to create powerful narratives about cultural heritage and contemporary Black experience in the Midwest.',
    birthYear: 1990,
    image: 'artist-mixed-media',
    artworkIds: ['art-11', 'art-12']
  },
  {
    id: 'artist-6',
    name: 'Thomas Bergstrom',
    bio: 'Thomas Bergstrom\'s minimalist installations explore space, light, and perception. His work has been featured in galleries across Minneapolis and has earned him recognition as a leading voice in contemporary Minnesota art.',
    birthYear: 1972,
    image: 'artist-minimalist',
    artworkIds: ['art-13', 'art-14']
  }
];

export const movements: Movement[] = [
  {
    id: 'movement-1',
    name: 'Minnesota Abstract Expressionism',
    period: '2000s - Present',
    startYear: 2000,
    description: 'A regional variation of abstract expressionism that emerged in the Twin Cities, characterized by bold color palettes inspired by Minnesota\'s dramatic seasonal changes and natural landscapes. Artists in this movement blend emotional intensity with references to local geography.',
    keyCharacteristics: [
      'Bold, seasonal color palettes',
      'Large-scale canvases',
      'Gestural brushwork',
      'References to natural landscapes',
      'Emotional intensity'
    ],
    artworkIds: ['art-1', 'art-2', 'art-3']
  },
  {
    id: 'movement-2',
    name: 'Urban Documentation',
    period: '2010s - Present',
    startYear: 2010,
    description: 'A photographic movement focused on documenting the rapid transformation of Minnesota\'s urban centers. These artists capture both the architectural changes and the human stories within evolving neighborhoods.',
    keyCharacteristics: [
      'Documentary photography',
      'Focus on urban transformation',
      'Community-centered narratives',
      'Black and white and color work',
      'Historical preservation themes'
    ],
    artworkIds: ['art-4', 'art-5']
  },
  {
    id: 'movement-3',
    name: 'Environmental Sculpture',
    period: '1990s - Present',
    startYear: 1990,
    description: 'Minnesota artists working in sculpture with a focus on environmental themes, particularly the state\'s water resources and climate. These works often incorporate industrial and natural materials in dialogue.',
    keyCharacteristics: [
      'Use of industrial materials',
      'Environmental themes',
      'Large-scale installations',
      'Integration with natural spaces',
      'Water and resource consciousness'
    ],
    artworkIds: ['art-6', 'art-7']
  },
  {
    id: 'movement-4',
    name: 'Contemporary Regionalism',
    period: '1980s - Present',
    startYear: 1980,
    description: 'A revival of regionalist landscape painting that celebrates Minnesota\'s diverse geography. These artists work in realistic styles while bringing contemporary perspectives to traditional landscape painting.',
    keyCharacteristics: [
      'Realistic landscape painting',
      'Focus on Minnesota geography',
      'Traditional techniques with modern vision',
      'Celebration of rural spaces',
      'Attention to light and atmosphere'
    ],
    artworkIds: ['art-8', 'art-9', 'art-10']
  },
  {
    id: 'movement-5',
    name: 'Midwest Mixed-Media Narrative',
    period: '2015 - Present',
    startYear: 2015,
    description: 'A contemporary movement combining various media to tell stories about identity, heritage, and place in the Midwest. These artists blend traditional craft techniques with contemporary art practices.',
    keyCharacteristics: [
      'Mixed-media techniques',
      'Narrative focus',
      'Cultural heritage themes',
      'Textile integration',
      'Found object incorporation'
    ],
    artworkIds: ['art-11', 'art-12']
  },
  {
    id: 'movement-6',
    name: 'Minimalist Installation',
    period: '1990s - Present',
    startYear: 1990,
    description: 'Minnesota artists working in minimalist traditions, creating installations that explore perception, space, and the relationship between viewer and environment through subtle interventions.',
    keyCharacteristics: [
      'Minimalist aesthetics',
      'Focus on light and space',
      'Subtle environmental interventions',
      'Perceptual exploration',
      'Site-specific installations'
    ],
    artworkIds: ['art-13', 'art-14']
  }
];

export const artworks: Artwork[] = [
  {
    id: 'art-1',
    title: 'Winter Solstice',
    artistId: 'artist-1',
    year: 2022,
    medium: 'Oil on canvas',
    dimensions: '72 × 96 inches',
    description: 'Winter Solstice captures the crystalline quality of Minnesota\'s coldest months through layers of deep blues, purples, and sudden bursts of white. Anderson\'s gestural technique evokes the feeling of wind across frozen lakes and the quiet intensity of a winter landscape at dusk.',
    image: 'abstract-winter',
    movementId: 'movement-1',
    featured: true
  },
  {
    id: 'art-2',
    title: 'Autumn Resonance',
    artistId: 'artist-1',
    year: 2021,
    medium: 'Acrylic on canvas',
    dimensions: '60 × 80 inches',
    description: 'A symphony of oranges, reds, and golds that speaks to the dramatic transformation of Minnesota forests in fall. The layered brushstrokes create a sense of movement and change, reflecting the fleeting nature of the season.',
    image: 'abstract-autumn',
    movementId: 'movement-1'
  },
  {
    id: 'art-3',
    title: 'Spring Awakening',
    artistId: 'artist-1',
    year: 2023,
    medium: 'Mixed media on canvas',
    dimensions: '68 × 92 inches',
    description: 'This vibrant work celebrates the explosive return of life to the Minnesota landscape after winter. Bright greens and yellows emerge from darker undertones, suggesting the gradual but inevitable arrival of spring.',
    image: 'abstract-spring',
    movementId: 'movement-1'
  },
  {
    id: 'art-4',
    title: 'Rondo Avenue Remembered',
    artistId: 'artist-2',
    year: 2020,
    medium: 'Archival pigment print',
    dimensions: '30 × 40 inches',
    description: 'A haunting photograph documenting the historic Rondo neighborhood in St. Paul, examining the lasting impact of urban renewal and highway construction on Black communities. Chen layers historical research with contemporary street photography.',
    image: 'urban-rondo',
    movementId: 'movement-2'
  },
  {
    id: 'art-5',
    title: 'Mill District Transformation',
    artistId: 'artist-2',
    year: 2021,
    medium: 'Digital photography series',
    dimensions: '24 × 36 inches (each)',
    description: 'This series documents the transformation of Minneapolis\' Mill District from industrial ruins to luxury apartments, questioning who belongs in the new urban landscape and what is lost in development.',
    image: 'urban-mills',
    movementId: 'movement-2'
  },
  {
    id: 'art-6',
    title: 'Watershed',
    artistId: 'artist-3',
    year: 2019,
    medium: 'Steel and recycled glass',
    dimensions: '15 × 8 × 6 feet',
    description: 'A monumental installation that uses flowing forms in steel and blue-green glass to represent Minnesota\'s complex watershed systems. The piece invites viewers to consider the interconnected nature of water resources.',
    image: 'sculpture-water',
    movementId: 'movement-3'
  },
  {
    id: 'art-7',
    title: 'Ten Thousand Lakes',
    artistId: 'artist-3',
    year: 2022,
    medium: 'Stainless steel and LED lighting',
    dimensions: '12 × 20 × 4 feet',
    description: 'An illuminated sculpture featuring thousands of small reflective steel elements arranged to suggest the distribution of Minnesota\'s lakes across the landscape. The LED lighting changes with the time of day.',
    image: 'sculpture-lakes',
    movementId: 'movement-3',
    featured: true
  },
  {
    id: 'art-8',
    title: 'Lake Superior Dawn',
    artistId: 'artist-4',
    year: 2021,
    medium: 'Oil on canvas',
    dimensions: '36 × 48 inches',
    description: 'A serene depiction of sunrise over Lake Superior\'s North Shore, capturing the subtle gradations of light on water and the dramatic cliff faces that characterize this region. Olson\'s attention to atmospheric detail creates a sense of profound stillness.',
    image: 'landscape-superior',
    movementId: 'movement-4'
  },
  {
    id: 'art-9',
    title: 'Prairie Evening',
    artistId: 'artist-4',
    year: 2020,
    medium: 'Oil on canvas',
    dimensions: '30 × 40 inches',
    description: 'The vast sky of southwestern Minnesota dominates this composition, with the prairie grasses below rendered in careful detail. The painting captures the expansive quality and quiet beauty of Minnesota\'s prairie regions.',
    image: 'landscape-prairie',
    movementId: 'movement-4'
  },
  {
    id: 'art-10',
    title: 'Boundary Waters Silence',
    artistId: 'artist-4',
    year: 2022,
    medium: 'Oil on linen',
    dimensions: '40 × 60 inches',
    description: 'A contemplative view of the Boundary Waters Canoe Area, focusing on the mirror-like quality of water between islands of pine. Olson captures the pristine wilderness that defines northern Minnesota.',
    image: 'landscape-boundary',
    movementId: 'movement-4'
  },
  {
    id: 'art-11',
    title: 'Threads of Migration',
    artistId: 'artist-5',
    year: 2023,
    medium: 'Textile, paint, and found objects',
    dimensions: '84 × 60 inches',
    description: 'A powerful mixed-media work incorporating traditional African textiles with contemporary materials, exploring narratives of the Great Migration and Black life in Minnesota. Family photographs and objects are woven into the composition.',
    image: 'mixed-migration',
    movementId: 'movement-5',
    featured: true
  },
  {
    id: 'art-12',
    title: 'North Star Stories',
    artistId: 'artist-5',
    year: 2022,
    medium: 'Mixed media on panel',
    dimensions: '48 × 72 inches',
    description: 'Drawing on Minnesota\'s identity as the North Star State and its historical role in the Underground Railroad, this work layers maps, text, fabric, and paint to create a rich visual narrative about place and belonging.',
    image: 'mixed-northstar',
    movementId: 'movement-5'
  },
  {
    id: 'art-13',
    title: 'Light Study No. 7',
    artistId: 'artist-6',
    year: 2021,
    medium: 'Fluorescent tubes and mirrors',
    dimensions: 'Site-specific installation',
    description: 'A minimalist installation that uses carefully positioned fluorescent tubes and mirrors to transform gallery space through light. The work shifts subtly throughout the day as natural light interacts with the artificial sources.',
    image: 'minimalist-light',
    movementId: 'movement-6'
  },
  {
    id: 'art-14',
    title: 'Interval',
    artistId: 'artist-6',
    year: 2023,
    medium: 'White paint and shadow',
    dimensions: 'Variable dimensions',
    description: 'An almost invisible intervention consisting of subtle geometric forms painted in matte white on white walls. The work becomes visible only through shadows cast at certain times of day, asking viewers to slow down and observe carefully.',
    image: 'minimalist-interval',
    movementId: 'movement-6'
  }
];

export const getArtworkById = (id: string) => artworks.find(art => art.id === id);
export const getArtistById = (id: string) => artists.find(artist => artist.id === id);
export const getMovementById = (id: string) => movements.find(movement => movement.id === id);

export const getArtworksByArtist = (artistId: string) => 
  artworks.filter(art => art.artistId === artistId);

export const getArtworksByMovement = (movementId: string) => 
  artworks.filter(art => art.movementId === movementId);

export const getRelatedArtworks = (artworkId: string, limit: number = 3) => {
  const artwork = getArtworkById(artworkId);
  if (!artwork) return [];
  
  // Get artworks from same movement, excluding current artwork
  const related = artworks.filter(
    art => art.movementId === artwork.movementId && art.id !== artworkId
  );
  
  return related.slice(0, limit);
};

export const searchArtworks = (query: string) => {
  const lowerQuery = query.toLowerCase();
  return artworks.filter(
    art => 
      art.title.toLowerCase().includes(lowerQuery) ||
      art.description.toLowerCase().includes(lowerQuery) ||
      getArtistById(art.artistId)?.name.toLowerCase().includes(lowerQuery) ||
      getMovementById(art.movementId)?.name.toLowerCase().includes(lowerQuery)
  );
};
