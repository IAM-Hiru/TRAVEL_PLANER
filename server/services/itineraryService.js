const ACTIVITY_TEMPLATES = {
  Nature: ['Visit national park', 'Sunrise viewpoint hike', 'Botanical garden walk', 'Wildlife sanctuary tour'],
  Adventure: ['Zip-lining experience', 'River rafting', 'Mountain trekking', 'Paragliding session'],
  History: ['Heritage museum tour', 'Ancient fort exploration', 'Historical walking tour', 'Archaeological site visit'],
  Food: ['Local street food tour', 'Traditional restaurant lunch', 'Cooking class experience', 'Night market food crawl'],
  Shopping: ['Local bazaar shopping', 'Artisan craft market', 'Mall and boutique visit', 'Souvenir shopping street'],
  Relaxation: ['Spa and wellness session', 'Beach relaxation', 'Yoga by the lake', 'Scenic sunset cruise'],
};

const FOOD_BY_TYPE = {
  Solo: ['Cafe brunch', 'Street food stalls', 'Rooftop dinner'],
  Family: ['Family restaurant', 'Buffet lunch', 'Kid-friendly diner'],
  Friends: ['BBQ night', 'Pub and grill', 'Group dinner party'],
  Couple: ['Fine dining', 'Candlelight dinner', 'Wine and dine'],
};

function pickRandom(arr, count = 1) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function buildDayPlan(dayNum, destination, interests, travelType, budgetPerDay) {
  const primaryInterest = interests[0] || 'Nature';
  const activities = ACTIVITY_TEMPLATES[primaryInterest] || ACTIVITY_TEMPLATES.Nature;
  const altActivities = interests.length > 1
    ? (ACTIVITY_TEMPLATES[interests[1]] || activities)
    : activities;

  return {
    day: dayNum,
    title: `Day ${dayNum} in ${destination}`,
    estimatedCost: Math.round(budgetPerDay * (0.85 + Math.random() * 0.3)),
    morning: {
      activity: pickRandom(activities, 1)[0],
      time: '8:00 AM - 12:00 PM',
      tip: 'Start early to avoid crowds',
    },
    afternoon: {
      activity: pickRandom(altActivities, 1)[0],
      time: '12:00 PM - 5:00 PM',
      tip: 'Stay hydrated and take breaks',
    },
    evening: {
      activity: `Explore ${destination} nightlife & local culture`,
      time: '5:00 PM - 10:00 PM',
      tip: 'Book restaurants in advance on weekends',
    },
    food: pickRandom(FOOD_BY_TYPE[travelType] || FOOD_BY_TYPE.Solo, 2),
    transport: dayNum === 1
      ? ['Airport/train transfer to hotel', 'Local taxi or ride-share']
      : ['Public transit day pass', 'Walking tours in city center'],
  };
}

export async function generateItinerary(tripData) {
  const { destination, days, budget, travelType, interests, travelers } = tripData;
  const interestList = Array.isArray(interests) ? interests : [interests].filter(Boolean);
  const numDays = Math.min(Math.max(parseInt(days) || 1, 1), 14);
  const totalBudget = parseFloat(budget) || 1000;
  const budgetPerDay = totalBudget / numDays;

  const dayPlans = [];
  for (let d = 1; d <= numDays; d++) {
    const rotatedInterests = [...interestList.slice((d - 1) % interestList.length), ...interestList];
    dayPlans.push(buildDayPlan(d, destination, rotatedInterests.length ? rotatedInterests : ['Nature'], travelType, budgetPerDay));
  }

  const totalEstimated = dayPlans.reduce((sum, d) => sum + d.estimatedCost, 0);

  return {
    destination,
    travelers,
    travelType,
    interests: interestList,
    totalDays: numDays,
    totalEstimatedCost: totalEstimated,
    budgetFriendlyTips: [
      `Book accommodations in ${destination} 2-3 weeks ahead for best rates`,
      'Use public transport instead of taxis for city exploration',
      'Eat at local markets for authentic and affordable meals',
      'Look for combo tickets for multiple attractions',
      `Traveling with ${travelers} person(s)? Split shared costs like transport`,
    ],
    safetyTips: [
      'Keep digital copies of passport and ID',
      'Share your itinerary with a family member',
      'Use registered taxis or verified ride apps',
      'Check local emergency numbers before arrival',
      'Stay aware of weather conditions each day',
    ],
    days: dayPlans,
    generatedAt: new Date().toISOString(),
    source: process.env.AI_API_KEY ? 'ai-enhanced' : 'smart-template',
  };
}

export async function generateItineraryWithAI(tripData) {
  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    return generateItinerary(tripData);
  }

  try {
    const prompt = `Generate a ${tripData.days}-day travel itinerary for ${tripData.destination}.
Travel type: ${tripData.travelType}. Interests: ${(tripData.interests || []).join(', ')}.
Budget: $${tripData.budget}. Travelers: ${tripData.travelers}.
Return JSON with: days array (day, title, estimatedCost, morning/afternoon/evening objects with activity/time/tip),
food suggestions, transport, safetyTips array, budgetFriendlyTips array.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a travel planner. Respond only with valid JSON.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) throw new Error('AI API failed');

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    const parsed = JSON.parse(content.replace(/```json\n?|\n?```/g, '').trim());
    return { ...parsed, source: 'openai', generatedAt: new Date().toISOString() };
  } catch {
    return generateItinerary(tripData);
  }
}
