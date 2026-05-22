const MOCK_PLACES = [
  { name: 'Historic City Center', category: 'History', rating: 4.7, description: 'Explore centuries-old architecture and landmarks.', distance: '1.2 km' },
  { name: 'Central Park & Gardens', category: 'Nature', rating: 4.5, description: 'Beautiful green space perfect for walks and picnics.', distance: '2.5 km' },
  { name: 'Local Food Market', category: 'Food', rating: 4.8, description: 'Taste authentic local cuisine and street food.', distance: '0.8 km' },
  { name: 'Adventure Sports Zone', category: 'Adventure', rating: 4.4, description: 'Thrilling outdoor activities and water sports.', distance: '5 km' },
  { name: 'Art & Culture Museum', category: 'History', rating: 4.6, description: 'World-class exhibits and cultural artifacts.', distance: '3 km' },
  { name: 'Shopping District', category: 'Shopping', rating: 4.3, description: 'Boutiques, malls, and local artisan shops.', distance: '1.5 km' },
  { name: 'Sunset Viewpoint', category: 'Nature', rating: 4.9, description: 'Breathtaking panoramic views at golden hour.', distance: '4 km' },
  { name: 'Spa & Wellness Retreat', category: 'Relaxation', rating: 4.5, description: 'Rejuvenate with traditional spa treatments.', distance: '6 km' },
];

const MOCK_HOTELS = [
  { name: 'Grand Vista Hotel', priceRange: '$80 - $120/night', rating: 4.5, location: 'City Center', budgetFriendly: true },
  { name: 'Sunrise Boutique Inn', priceRange: '$50 - $90/night', rating: 4.3, location: 'Old Town', budgetFriendly: true },
  { name: 'Luxury Palace Resort', priceRange: '$200 - $350/night', rating: 4.8, location: 'Waterfront', budgetFriendly: false },
  { name: 'Traveler\'s Hostel Hub', priceRange: '$25 - $45/night', rating: 4.1, location: 'Near Station', budgetFriendly: true },
  { name: 'Green Leaf Eco Lodge', priceRange: '$60 - $100/night', rating: 4.6, location: 'Nature District', budgetFriendly: true },
  { name: 'Metro Business Hotel', priceRange: '$90 - $140/night', rating: 4.4, location: 'Downtown', budgetFriendly: false },
];

export async function getNearbyPlaces(destination, category) {
  const apiKey = process.env.PLACES_API_KEY;

  if (apiKey) {
    try {
      const geoRes = await fetch(
        `https://api.opentripmap.com/0.1/en/places/geoname?name=${encodeURIComponent(destination)}&apikey=${apiKey}`
      );
      const geo = await geoRes.json();
      if (geo.geonameId) {
        const radius = 10000;
        const kinds = category || 'interesting_places';
        const placesRes = await fetch(
          `https://api.opentripmap.com/0.1/en/places/radius?radius=${radius}&lon=${geo.lon}&lat=${geo.lat}&kinds=${kinds}&format=json&limit=10&apikey=${apiKey}`
        );
        const places = await placesRes.json();
        if (Array.isArray(places) && places.length) {
          return places.map((p) => ({
            name: p.name,
            category: p.kinds?.split(',')[0]?.replace(/_/g, ' ') || 'Attraction',
            rating: (3.5 + Math.random() * 1.5).toFixed(1),
            description: `Popular attraction in ${destination}`,
            distance: p.dist ? `${(p.dist / 1000).toFixed(1)} km` : 'Nearby',
          }));
        }
      }
    } catch {
      /* fallback to mock */
    }
  }

  let places = [...MOCK_PLACES];
  if (category) {
    places = places.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  return places.map((p) => ({
    ...p,
    name: `${p.name} - ${destination}`,
  }));
}

export async function getHotels(destination, budget) {
  const budgetNum = parseFloat(budget) || 1000;
  let hotels = MOCK_HOTELS.map((h) => ({
    ...h,
    name: h.name,
    location: `${h.location}, ${destination}`,
  }));

  if (budgetNum < 500) {
    hotels = hotels.filter((h) => h.budgetFriendly);
  }

  return hotels;
}
