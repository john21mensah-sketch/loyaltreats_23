import { GoogleGenAI, Type } from "@google/genai";
import { Ad, Recommendation, Restaurant, Customer, Post, AISuggestion, Rating, ReviewSummary, RestaurantAd } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getRestaurantRecommendation = async (
  preferences: string[],
  visited: string[],
  restaurants: Restaurant[]
): Promise<Recommendation | null> => {
  try {
    const availableRestaurants = restaurants
      .filter(r => !visited.includes(r.name) && r.monthlyFeePaid)
      .map(r => `${r.name} (${r.cuisine})`)
      .join(', ');

    if (!availableRestaurants) {
      return {
        restaurantName: "Explore More!",
        reason: "You've visited all our current partner restaurants. Check back soon for new additions!"
      };
    }

    const prompt = `
      A user has the following food preferences: ${preferences.join(', ')}.
      They have already visited these restaurants: ${visited.join(', ')}.
      From the following list of available restaurants, recommend one for them to try next.
      Available Restaurants: ${availableRestaurants}.
      Provide a short, compelling reason for the recommendation.
    `;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            restaurantName: {
              type: Type.STRING,
              description: "The name of the recommended restaurant."
            },
            reason: {
              type: Type.STRING,
              description: "A short, compelling reason for why the user should visit this restaurant."
            }
          },
          required: ["restaurantName", "reason"]
        }
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as Recommendation;
  } catch (error) {
    console.error("Error getting restaurant recommendation:", error);
    return null;
  }
};

export const getPersonalizedFeed = async (
  customer: Customer,
  followedRestaurants: Restaurant[]
): Promise<string[] | null> => {
  try {
    const postsFromFollowed = followedRestaurants.flatMap(r => 
        r.posts.map(p => ({
            postId: p.id,
            restaurantId: r.id,
            restaurantCuisine: r.cuisine,
            postText: p.text,
            postTimestamp: p.timestamp,
        }))
    );

    if (postsFromFollowed.length === 0) {
        return [];
    }

    const prompt = `
      You are an advanced AI content curator for a restaurant discovery app called LoyaltyEats. 
      Your task is to personalize a user's news feed by ranking posts from restaurants they follow.

      Here is the user's profile:
      - Preferences: ${customer.preferences.join(', ')}
      - Recently Visited Restaurant IDs: ${customer.visitedRestaurantIds.join(', ')}
      - Followed Restaurant IDs: ${customer.followedRestaurantIds.join(', ')}

      Here are the latest posts from the user's followed restaurants:
      ${JSON.stringify(postsFromFollowed, null, 2)}

      Please rank these posts based on what you think the user would find most interesting and relevant. 
      Prioritize posts that align with their explicit preferences (e.g., cuisine type) and recent activity. 
      Newer posts should generally be ranked higher, but relevance is more important.

      Return only the post IDs in the optimal order for the user's feed.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rankedPostIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "An array of post IDs, sorted in order of relevance for the user."
            }
          },
          required: ["rankedPostIds"]
        }
      }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as { rankedPostIds: string[] };
    return result.rankedPostIds;

  } catch (error) {
    console.error("Error generating personalized feed:", error);
    return null;
  }
};

export const getAISuggestions = async (
  customer: Customer,
  restaurants: Restaurant[]
): Promise<AISuggestion[] | null> => {
  try {
    const customerProfile = {
      preferences: customer.preferences,
      visitedRestaurantIds: customer.visitedRestaurantIds,
      followedRestaurantIds: customer.followedRestaurantIds,
      recentRedemptions: customer.payments.filter(p => p.pointsUsed && p.itemName).slice(-5).map(r => r.itemName)
    };

    const availableRestaurants = restaurants
      .filter(r => r.monthlyFeePaid)
      .map(r => ({
        name: r.name,
        cuisine: r.cuisine,
        menuHighlights: r.menu.slice(0, 3).map(m => m.name),
        recentPosts: r.posts.slice(0, 2).map(p => p.text)
      }));

    const prompt = `
      Act as a friendly and insightful AI food concierge for LoyaltyEats.
      Based on the user's profile and the available restaurant data, generate 3-4 personalized suggestions.
      Suggestions can be about specific dishes to try, deals to grab, or events to attend.
      Make the suggestions concise, exciting, and directly relevant to the user's tastes and history.
      Format the output as a JSON array of objects.

      User Profile:
      ${JSON.stringify(customerProfile, null, 2)}

      Available Restaurants:
      ${JSON.stringify(availableRestaurants, null, 2)}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  restaurantName: { type: Type.STRING },
                  suggestion: { type: Type.STRING },
                  type: { type: Type.STRING, description: "Can be 'dish', 'deal', or 'event'" }
                },
                required: ["restaurantName", "suggestion", "type"]
              }
            }
          },
          required: ["suggestions"]
        }
      }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as { suggestions: AISuggestion[] };
    return result.suggestions;

  } catch (error) {
    console.error("Error generating AI suggestions:", error);
    return null;
  }
};

export const getReviewSummary = async (ratings: Rating[]): Promise<ReviewSummary | null> => {
  if (ratings.length < 3) {
    return {
      strengths: ["Not enough data yet."],
      weaknesses: ["Not enough data yet."],
      suggestedImprovement: "Encourage more customers to leave reviews to generate insights."
    };
  }
  
  try {
    const formattedRatings = ratings.map(r => `- ${r.stars} stars: "${r.comment}"`).join('\n');

    const prompt = `
      You are a helpful restaurant business consultant AI.
      Analyze the following customer reviews for a restaurant and provide a concise summary.
      Identify 2-3 key strengths, 2-3 common weaknesses, and one top suggested improvement.
      Focus on actionable feedback. Be brief and use bullet points.

      Customer Reviews:
      ${formattedRatings}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of key strengths mentioned in the reviews."
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of common weaknesses or complaints from the reviews."
            },
            suggestedImprovement: {
              type: Type.STRING,
              description: "The single most impactful improvement the restaurant could make based on feedback."
            }
          },
          required: ["strengths", "weaknesses", "suggestedImprovement"]
        }
      }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as ReviewSummary;

  } catch (error) {
    console.error("Error generating review summary:", error);
    return null;
  }
};

export const getPromotionalAd = async (
  customer: Customer,
  activeAds: (RestaurantAd & { restaurantName: string })[]
): Promise<(RestaurantAd & { restaurantName: string }) | null> => {
  if (activeAds.length === 0) {
    return null;
  }

  try {
    const prompt = `
      You are an intelligent ad targeting system for a restaurant app.
      Your goal is to select the *single most relevant* ad to show to a user as a promotional popup.
      Base your decision on the user's profile and the available ads.

      User Profile:
      - Preferences: ${customer.preferences.join(', ')}
      - Followed Restaurant IDs: ${customer.followedRestaurantIds.join(', ')}
      - Recently Visited Restaurant IDs: ${customer.visitedRestaurantIds.slice(-5).join(', ')}
      - Location: ${customer.location}

      Available Ads (with their restaurant IDs):
      ${JSON.stringify(activeAds.map(ad => ({ adId: ad.id, restaurantId: ad.restaurantId, headline: ad.headline, body: ad.body })), null, 2)}
      
      Analyze the user profile and the ads. An ad from a followed restaurant is highly relevant. An ad matching their cuisine preferences is also very relevant.
      Return a JSON object containing only the "adId" of the single best ad to show.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            adId: {
              type: Type.STRING,
              description: "The ID of the single most relevant ad."
            }
          },
          required: ["adId"]
        }
      }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as { adId: string };
    
    return activeAds.find(ad => ad.id === result.adId) || null;

  } catch (error) {
    console.error("Error getting promotional ad:", error);
    // Fallback to a random ad if AI fails
    return activeAds[Math.floor(Math.random() * activeAds.length)];
  }
};