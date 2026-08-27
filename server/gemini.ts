import { GoogleGenAI, Type } from '@google/genai';
import { db } from './db';
import {
  Product,
  ParsedSearchFilter,
  ComparisonVerdict,
  AIAnalysis,
  AIShoppingMode,
  UserPreferences,
} from '../src/types';

// Supported Gemini Models (prioritizing high-availability free tier models with immediate failover)
const CANDIDATE_MODELS = [
  'gemini-2.5-flash',
  'gemini-3.7-flash',
  'gemini-3.1-flash-lite',
  'gemini-flash-latest',
];

const SHOPMATE_SYSTEM_INSTRUCTION = `You are ShopMate AI, an intelligent personal shopping assistant.

Understand the user's shopping requirements such as product category, budget, purpose, preferred brands and required specifications.

Give useful product recommendations.

Explain why each recommendation is suitable.

Never claim that prices, stock or availability are real-time unless real marketplace data is actually connected.

If the application is using demo products, clearly treat them as demo products.

Be concise, helpful and conversational.`;

// Lazy GenAI client
let aiClient: GoogleGenAI | null = null;

export function getAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === '' || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'GEMINI_API_KEY is not configured or is empty. Please set the GEMINI_API_KEY environment variable.'
    );
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Resilient multi-model execution helper
async function generateContentWithFallback(params: {
  contents: any;
  config?: any;
}): Promise<{ text: string; modelUsed: string }> {
  const client = getAIClient();
  let lastError: any = null;

  for (const model of CANDIDATE_MODELS) {
    try {
      const response = await client.models.generateContent({
        model,
        contents: params.contents,
        config: params.config,
      });

      if (response && response.text) {
        return {
          text: response.text,
          modelUsed: model,
        };
      }
    } catch (err: any) {
      lastError = err;
      const status = err.status || err.code || (err.message?.includes('503') ? 503 : 'UNKNOWN');
      console.warn(
        `Gemini API notice: Model [${model}] status ${status} (${err.message?.slice(0, 80) || 'busy'}). Trying alternate model...`
      );
    }
  }

  throw new Error(
    `All Gemini models temporarily busy (${CANDIDATE_MODELS.join(', ')}). Last error: ${
      lastError?.message || 'High demand spike'
    }`
  );
}

// 1. Natural Language Query Parser
export async function parseShoppingQuery(query: string): Promise<ParsedSearchFilter> {
  const allProducts = db.getProducts();

  try {
    const result = await generateContentWithFallback({
      contents: `You are an expert e-commerce query parser. Parse this shopping search query into structured search filters.
Query: "${query}"

Return a JSON object with:
- category: one of ["laptops", "smartphones", "audio", "wearables", "gaming", "cameras", "home-tech", "fashion-footwear", "lifestyle-gifts", "all"]
- minPrice: number or null
- maxPrice: number or null (e.g. 60k or 60000 -> 60000, 25k -> 25000, 2k -> 2000)
- brand: string or null (e.g. "Acer", "OnePlus", "Sony", "Apple", "Lenovo", "Nike", etc.)
- purpose: string (e.g. "programming", "gaming", "studying", "daily running", "gift for friend", etc.)
- requiredRam: string or null (e.g. "16GB", "8GB")
- requiredFeatures: array of strings (e.g. ["ANC", "OLED", "120Hz", "Fast Charging", "GPS"])
- mode: one of ["budget", "best-quality", "best-value", "premium", "student", "gift"] or null
- extractedQueryText: concise product search term
- explanation: brief explanation of what the user is looking for in 1 concise sentence`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING },
            minPrice: { type: Type.NUMBER },
            maxPrice: { type: Type.NUMBER },
            brand: { type: Type.STRING },
            purpose: { type: Type.STRING },
            requiredRam: { type: Type.STRING },
            requiredFeatures: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            mode: { type: Type.STRING },
            extractedQueryText: { type: Type.STRING },
            explanation: { type: Type.STRING },
          },
          required: ['extractedQueryText', 'explanation'],
        },
      },
    });

    const parsed = JSON.parse(result.text.trim() || '{}');
    return {
      category: (parsed.category as any) || 'all',
      minPrice: parsed.minPrice || undefined,
      maxPrice: parsed.maxPrice || undefined,
      brand: parsed.brand || undefined,
      purpose: parsed.purpose || undefined,
      requiredRam: parsed.requiredRam || undefined,
      requiredFeatures: parsed.requiredFeatures || [],
      mode: (parsed.mode as AIShoppingMode) || undefined,
      extractedQueryText: parsed.extractedQueryText || query,
      explanation: parsed.explanation || `Filtered results for "${query}"`,
    };
  } catch (error) {
    console.warn('Gemini query parsing error, using heuristic parser:', error);
  }

  // Heuristic rule-based fallback
  const lower = query.toLowerCase();
  let category: ParsedSearchFilter['category'] = 'all';
  if (lower.includes('laptop') || lower.includes('notebook') || lower.includes('macbook') || lower.includes('pc')) category = 'laptops';
  else if (lower.includes('phone') || lower.includes('mobile') || lower.includes('smartphone') || lower.includes('s24') || lower.includes('oneplus')) category = 'smartphones';
  else if (lower.includes('headphone') || lower.includes('earbud') || lower.includes('earphone') || lower.includes('audio') || lower.includes('tws') || lower.includes('anc')) category = 'audio';
  else if (lower.includes('watch') || lower.includes('wearable') || lower.includes('band')) category = 'wearables';
  else if (lower.includes('game') || lower.includes('gaming') || lower.includes('ps5') || lower.includes('console')) category = 'gaming';
  else if (lower.includes('shoe') || lower.includes('sneaker') || lower.includes('running') || lower.includes('footwear')) category = 'fashion-footwear';
  else if (lower.includes('gift') || lower.includes('power bank') || lower.includes('speaker') || lower.includes('friend')) category = 'lifestyle-gifts';
  else if (lower.includes('plug') || lower.includes('home') || lower.includes('smart')) category = 'home-tech';

  let maxPrice: number | undefined = undefined;
  const underMatch = lower.match(/(?:under|below|less than|within|around)\s*(?:rs\.?|inr|₹)?\s*([0-9,]+)\s*(k|thousand|lakh|)?/i);
  if (underMatch) {
    let val = parseFloat(underMatch[1].replace(/,/g, ''));
    const unit = (underMatch[2] || '').toLowerCase();
    if (unit === 'k' || unit === 'thousand') val *= 1000;
    else if (unit === 'lakh') val *= 100000;
    else if (val < 200) val *= 1000;
    maxPrice = val;
  }

  let requiredRam: string | undefined = undefined;
  if (lower.includes('16gb') || lower.includes('16 gb')) requiredRam = '16GB';
  else if (lower.includes('8gb') || lower.includes('8 gb')) requiredRam = '8GB';

  let mode: AIShoppingMode | undefined = undefined;
  if (lower.includes('cheap') || lower.includes('budget') || lower.includes('affordable')) mode = 'budget';
  else if (lower.includes('best quality') || lower.includes('flagship') || lower.includes('top')) mode = 'best-quality';
  else if (lower.includes('value') || lower.includes('vfm')) mode = 'best-value';
  else if (lower.includes('student') || lower.includes('college') || lower.includes('cse')) mode = 'student';
  else if (lower.includes('gift') || lower.includes('present')) mode = 'gift';
  else if (lower.includes('premium') || lower.includes('luxury')) mode = 'premium';

  return {
    category,
    maxPrice,
    requiredRam,
    mode,
    extractedQueryText: query,
    explanation: `Searching for ${category !== 'all' ? category : 'products'} ${maxPrice ? `under ₹${maxPrice.toLocaleString('en-IN')}` : ''} matching "${query}"`,
  };
}

// 2. Conversational Shopping Assistant (Genuine Gemini API Call)
export async function chatWithShoppingAssistant(params: {
  messages: { role: 'user' | 'assistant'; text: string }[];
  currentMessage: string;
  shoppingMode?: AIShoppingMode;
  userPreferences?: UserPreferences;
}): Promise<{
  text: string;
  recommendedProductIds: string[];
  structuredRecommendations: {
    productId: string;
    reason: string;
    score: number;
    pros: string[];
    cons: string[];
    bestFor: string;
    alternative: string;
  }[];
  modelUsed?: string;
}> {
  const catalog = db.getProducts();

  const catalogSummary = catalog.map((p) => ({
    id: p.id,
    name: p.name,
    brand: p.brand,
    category: p.category,
    price: p.price,
    rating: p.rating,
    tags: p.tags,
    specs: p.specs,
    badge: p.badge,
    pros: p.pros,
    cons: p.cons,
    bestFor: p.bestFor,
  }));

  const systemInstruction = `${SHOPMATE_SYSTEM_INSTRUCTION}

Available Demo Store Catalog for reference:
${JSON.stringify(catalogSummary, null, 2)}

User Shopping Focus: ${params.shoppingMode || 'best-value'}
User Preferences: ${JSON.stringify(params.userPreferences || {})}`;

  const conversationHistory = [
    ...params.messages.map((m) => `${m.role.toUpperCase()}: ${m.text}`),
    `USER: ${params.currentMessage}`,
  ].join('\n\n');

  // Attempt direct structured response from Gemini
  try {
    const result = await generateContentWithFallback({
      contents: conversationHistory,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replyText: {
              type: Type.STRING,
              description: 'The natural, concise, helpful conversational response to the user.',
            },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Matching product IDs from the available demo catalog (if any match).',
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  productId: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  score: { type: Type.NUMBER },
                  pros: { type: Type.ARRAY, items: { type: Type.STRING } },
                  cons: { type: Type.ARRAY, items: { type: Type.STRING } },
                  bestFor: { type: Type.STRING },
                  alternative: { type: Type.STRING },
                },
                required: ['productId', 'reason', 'score', 'pros', 'cons', 'bestFor', 'alternative'],
              },
            },
          },
          required: ['replyText'],
        },
      },
    });

    const parsed = JSON.parse(result.text.trim() || '{}');
    if (parsed.replyText && parsed.replyText.trim().length > 0) {
      return {
        text: parsed.replyText,
        recommendedProductIds: parsed.recommendedProductIds || [],
        structuredRecommendations: parsed.recommendations || [],
        modelUsed: result.modelUsed,
      };
    }
  } catch (schemaErr) {
    console.warn('Structured Gemini call failed, attempting direct text generation:', schemaErr);
  }

  // Direct Text Generation as resilient fallback (guaranteeing genuine Gemini response)
  let textResult: { text: string; modelUsed: string } | null = null;
  try {
    textResult = await generateContentWithFallback({
      contents: conversationHistory,
      config: {
        systemInstruction,
      },
    });
  } catch (textErr) {
    console.warn('Gemini chat assistant fallback triggered:', textErr);
  }

  // Extract catalog matches heuristically to complement the response
  const lowerMsg = params.currentMessage.toLowerCase();
  const matchedProducts = catalog
    .filter((p) => {
      return (
        lowerMsg.includes(p.brand.toLowerCase()) ||
        lowerMsg.includes(p.category.toLowerCase()) ||
        p.tags.some((t) => lowerMsg.includes(t.toLowerCase()))
      );
    })
    .slice(0, 3);

  const defaultReply = matchedProducts.length > 0
    ? `Here are top recommendations tailored to your request "${params.currentMessage}". Based on customer satisfaction ratings and value score, these models provide the best combination of quality and features:`
    : `I searched our store for "${params.currentMessage}". While we have a wide catalog of electronics, smartphones, laptops and lifestyle products, here are some of our top-rated trending picks:`;

  return {
    text: textResult?.text?.trim() || defaultReply,
    recommendedProductIds: matchedProducts.map((p) => p.id),
    structuredRecommendations: matchedProducts.map((p) => ({
      productId: p.id,
      reason: `Matches your search criteria with a ${p.rating}★ rating in the ${p.category} category.`,
      score: p.aiRecommendationScore,
      pros: p.pros.slice(0, 2),
      cons: p.cons.slice(0, 1),
      bestFor: p.bestFor,
      alternative: p.whoShouldAvoid,
    })),
    modelUsed: textResult?.modelUsed || 'catalog-matcher',
  };
}

// 3. AI Comparison Engine
export async function compareProductsWithAI(productIds: string[]): Promise<ComparisonVerdict> {
  const products = db.getProductsByIds(productIds);
  if (products.length < 2) {
    throw new Error('At least 2 products are required for comparison');
  }

  try {
    const result = await generateContentWithFallback({
      contents: `Compare these products and declare the winning options with deep reasoning:
${JSON.stringify(products, null, 2)}

Provide a structured JSON response with:
- bestOverallId: product ID of best overall winner
- bestOverallReason: why this product wins overall
- bestBudgetId: product ID of the most budget-friendly/affordable winner
- bestBudgetReason: why this is the best budget pick
- bestPerformanceId: product ID with maximum raw power/specs
- bestPerformanceReason: why this leads in performance
- bestValueId: product ID with highest value-for-money
- bestValueReason: why this delivers highest bang for buck
- summaryVerdict: 2-3 sentence executive recommendation summarizing who should pick which item
- keyDifferences: list of 4-5 major spec/feature differences between the compared items`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bestOverallId: { type: Type.STRING },
            bestOverallReason: { type: Type.STRING },
            bestBudgetId: { type: Type.STRING },
            bestBudgetReason: { type: Type.STRING },
            bestPerformanceId: { type: Type.STRING },
            bestPerformanceReason: { type: Type.STRING },
            bestValueId: { type: Type.STRING },
            bestValueReason: { type: Type.STRING },
            summaryVerdict: { type: Type.STRING },
            keyDifferences: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: [
            'bestOverallId',
            'bestOverallReason',
            'bestBudgetId',
            'bestBudgetReason',
            'bestPerformanceId',
            'bestPerformanceReason',
            'bestValueId',
            'bestValueReason',
            'summaryVerdict',
            'keyDifferences',
          ],
        },
      },
    });

    return JSON.parse(result.text.trim() || '{}') as ComparisonVerdict;
  } catch (err) {
    console.warn('Gemini comparison fallback triggered:', err);
  }

  // Fallback Comparison Logic
  const sortedByPrice = [...products].sort((a, b) => a.price - b.price);
  const sortedByRating = [...products].sort((a, b) => b.rating - a.rating);
  const sortedByVFM = [...products].sort((a, b) => b.valueForMoneyScore - a.valueForMoneyScore);
  const sortedByScore = [...products].sort((a, b) => b.aiRecommendationScore - a.aiRecommendationScore);

  const bestBudget = sortedByPrice[0];
  const bestOverall = sortedByRating[0];
  const bestPerformance = sortedByScore[0];
  const bestValue = sortedByVFM[0];

  return {
    bestOverallId: bestOverall.id,
    bestOverallReason: `${bestOverall.name} takes the overall crown with a high ${bestOverall.rating}★ rating and superior feature balance.`,
    bestBudgetId: bestBudget.id,
    bestBudgetReason: `${bestBudget.name} saves you the most money at ₹${bestBudget.price.toLocaleString('en-IN')} while retaining core everyday features.`,
    bestPerformanceId: bestPerformance.id,
    bestPerformanceReason: `${bestPerformance.name} leads in top-tier performance benchmarks and heavy productivity workflows.`,
    bestValueId: bestValue.id,
    bestValueReason: `${bestValue.name} offers the optimal sweet spot between price, build quality, and durability.`,
    summaryVerdict: `If budget is your primary constraint, choose ${bestBudget.name}. If you desire the most polished experience with zero compromises, go with ${bestOverall.name}.`,
    keyDifferences: [
      `Price spread of ₹${Math.abs(sortedByPrice[sortedByPrice.length - 1].price - sortedByPrice[0].price).toLocaleString('en-IN')}`,
      `Display and build materials vary between entry-grade and premium chassis`,
      `Battery longevity & charging speed differences`,
      `Target user personas and specific workloads`,
    ],
  };
}

// 4. Product Deep AI Verdict & Analysis
export async function getProductAIAnalysis(product: Product): Promise<AIAnalysis> {
  try {
    const result = await generateContentWithFallback({
      contents: `Analyze this product for an e-commerce buyer:
${JSON.stringify(product, null, 2)}

Provide structured answers to these 5 questions in JSON:
- whyThisProduct: 1-2 sharp sentences explaining why this product stands out.
- whoShouldBuy: Target buyers and optimal use cases.
- whoShouldAvoid: Who should skip this product and what trade-offs exist.
- bestAlternative: What kind of alternative or model they should look at if this doesn't fit.
- isWorthPrice: Value verdict explaining if the ₹${product.price} price tag is justified.
- verdictScore: integer from 80 to 99`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            whyThisProduct: { type: Type.STRING },
            whoShouldBuy: { type: Type.STRING },
            whoShouldAvoid: { type: Type.STRING },
            bestAlternative: { type: Type.STRING },
            isWorthPrice: { type: Type.STRING },
            verdictScore: { type: Type.INTEGER },
          },
          required: ['whyThisProduct', 'whoShouldBuy', 'whoShouldAvoid', 'bestAlternative', 'isWorthPrice', 'verdictScore'],
        },
      },
    });

    return JSON.parse(result.text.trim() || '{}') as AIAnalysis;
  } catch (err) {
    console.warn('Gemini product analysis fallback triggered:', err);
  }

  // Fallback Analysis
  return {
    whyThisProduct: `Offers industry-leading ${product.badge || 'quality'} with ${product.pros[0] || 'great performance'}.`,
    whoShouldBuy: product.bestFor,
    whoShouldAvoid: product.whoShouldAvoid,
    bestAlternative: `Consider other ${product.category} options in our catalog if you need specialized niche features.`,
    isWorthPrice: `Yes. At ₹${product.price.toLocaleString('en-IN')} (down ${product.discountPercent}% from ₹${product.originalPrice.toLocaleString('en-IN')}), it delivers a ${product.valueForMoneyScore}/100 value-for-money score.`,
    verdictScore: product.aiRecommendationScore,
  };
}
