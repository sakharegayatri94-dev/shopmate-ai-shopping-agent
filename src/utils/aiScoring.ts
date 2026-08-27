import {
  Product,
  AIShoppingMode,
  AdvancedFilterState,
  UserPreferences,
  DynamicAIScore,
} from '../types';

export function calculateDynamicAIScore(
  product: Product,
  context: {
    query?: string;
    filters?: Partial<AdvancedFilterState>;
    mode?: AIShoppingMode;
    userPreferences?: UserPreferences | null;
  }
): DynamicAIScore {
  const { query = '', filters = {}, mode = 'best-value', userPreferences } = context;

  let queryRelevance = 20; // baseline 20/30
  let specMatch = 18; // baseline 18/25
  let budgetFit = 16; // baseline 16/20
  let modeSynergy = 12; // baseline 12/15
  let customerSentiment = 8; // baseline 8/10

  const matchReasons: string[] = [];

  // --- 1. Query Relevance (0 - 30 pts) ---
  if (query && query.trim()) {
    const qTokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    const searchableText = `${product.name} ${product.brand} ${product.category} ${product.subcategory} ${product.description} ${product.tags.join(' ')} ${product.bestFor} ${Object.values(product.specs).join(' ')}`.toLowerCase();

    let matchedTokens = 0;
    qTokens.forEach((token) => {
      if (searchableText.includes(token)) {
        matchedTokens++;
      }
    });

    const tokenRatio = qTokens.length > 0 ? matchedTokens / qTokens.length : 1;
    queryRelevance = Math.round(10 + tokenRatio * 20); // 10 to 30

    if (tokenRatio >= 0.8) {
      matchReasons.push(`High keyword alignment with "${query.slice(0, 24)}"`);
    }
  } else {
    // If no query, default relevance depends on whether it has category match or popularity
    if (filters.category && filters.category !== 'all' && product.category === filters.category) {
      queryRelevance = 28;
      matchReasons.push(`Category match: ${product.category}`);
    } else {
      queryRelevance = product.badge === 'AI Recommended' ? 28 : product.badge === 'Best Value' ? 26 : 23;
    }
  }

  // --- 2. Specification Match (0 - 25 pts) ---
  let totalSpecChecks = 0;
  let passedSpecChecks = 0;

  // RAM
  if (filters.ram && filters.ram.length > 0) {
    totalSpecChecks++;
    const hasRam = filters.ram.some((r) =>
      Object.values(product.specs).some((val) =>
        String(val).toLowerCase().includes(r.toLowerCase())
      )
    );
    if (hasRam) {
      passedSpecChecks++;
      matchReasons.push(`Matches RAM requirement (${filters.ram.join(', ')})`);
    }
  }

  // Storage
  if (filters.storage && filters.storage.length > 0) {
    totalSpecChecks++;
    const hasStorage = filters.storage.some((s) =>
      Object.values(product.specs).some((val) =>
        String(val).toLowerCase().includes(s.toLowerCase())
      )
    );
    if (hasStorage) {
      passedSpecChecks++;
      matchReasons.push(`Matches storage spec (${filters.storage.join(', ')})`);
    }
  }

  // Processor
  if (filters.processor && filters.processor.length > 0) {
    totalSpecChecks++;
    const hasProc = filters.processor.some((p) =>
      Object.values(product.specs).some((val) =>
        String(val).toLowerCase().includes(p.toLowerCase())
      )
    );
    if (hasProc) {
      passedSpecChecks++;
      matchReasons.push(`Equipped with target processor family`);
    }
  }

  // Display Type / Screen
  if (filters.displayType && filters.displayType.length > 0) {
    totalSpecChecks++;
    const hasDisplay = filters.displayType.some((d) =>
      Object.values(product.specs).some((val) =>
        String(val).toLowerCase().includes(d.toLowerCase())
      ) || product.tags.some((t) => t.toLowerCase().includes(d.toLowerCase()))
    );
    if (hasDisplay) {
      passedSpecChecks++;
      matchReasons.push(`Matches display preference (${filters.displayType.join(', ')})`);
    }
  }

  // Features / Tags
  if (filters.features && filters.features.length > 0) {
    totalSpecChecks++;
    const hasFeature = filters.features.some((f) =>
      product.tags.some((t) => t.toLowerCase().includes(f.toLowerCase())) ||
      Object.values(product.specs).some((val) =>
        String(val).toLowerCase().includes(f.toLowerCase())
      )
    );
    if (hasFeature) {
      passedSpecChecks++;
      matchReasons.push(`Includes desired feature set`);
    }
  }

  if (totalSpecChecks > 0) {
    const ratio = passedSpecChecks / totalSpecChecks;
    specMatch = Math.round(10 + ratio * 15);
  } else {
    // Default spec score derived from base value for money and specs density
    specMatch = Math.round(16 + (product.valueForMoneyScore / 100) * 8);
  }

  // --- 3. Budget Fit (0 - 20 pts) ---
  const maxPrice = filters.maxPrice ?? 150000;
  const minPrice = filters.minPrice ?? 0;

  if (product.price <= maxPrice && product.price >= minPrice) {
    // Within budget: assess how well-priced it is
    const priceRatio = product.price / maxPrice;
    if (priceRatio <= 0.6) {
      budgetFit = 20;
      matchReasons.push(`Well under budget (₹${(maxPrice - product.price).toLocaleString('en-IN')} headroom)`);
    } else if (priceRatio <= 0.9) {
      budgetFit = 18;
      matchReasons.push(`Optimal price-to-feature sweet spot`);
    } else {
      budgetFit = 16;
      matchReasons.push(`Within specified budget ceiling`);
    }
  } else if (product.price > maxPrice) {
    const overPercent = (product.price - maxPrice) / maxPrice;
    budgetFit = Math.max(4, Math.round(14 - overPercent * 20));
  } else {
    budgetFit = 15;
  }

  // Bonus for dropping price / discounts
  if (product.priceTrend === 'dropping' || product.discountPercent >= 20) {
    budgetFit = Math.min(20, budgetFit + 2);
    if (product.priceTrend === 'dropping') {
      matchReasons.push(`Price trending downward (₹${(product.previousPrice - product.price).toLocaleString('en-IN')} off recent avg)`);
    }
  }

  // --- 4. Shopping Mode Synergy (0 - 15 pts) ---
  switch (mode) {
    case 'budget':
      if (product.price < 40000 || product.discountPercent >= 25 || product.badge === 'Budget Pick') {
        modeSynergy = 15;
        matchReasons.push(`Budget Mode: High savings & discount density`);
      } else {
        modeSynergy = Math.max(6, Math.round(15 - (product.price / 100000) * 10));
      }
      break;

    case 'best-quality':
    case 'premium':
      if (product.rating >= 4.6 && product.price >= 40000) {
        modeSynergy = 15;
        matchReasons.push(`Flagship Tier: Top-tier hardware & 4.6+ customer acclaim`);
      } else if (product.rating >= 4.4) {
        modeSynergy = 13;
      } else {
        modeSynergy = 9;
      }
      break;

    case 'best-value':
      if (product.valueForMoneyScore >= 92) {
        modeSynergy = 15;
        matchReasons.push(`Best Value: Exceptional specs-to-rupee ratio (Index: ${product.valueForMoneyScore}/100)`);
      } else {
        modeSynergy = Math.round((product.valueForMoneyScore / 100) * 15);
      }
      break;

    case 'student':
      if (
        product.tags.includes('coding') ||
        product.tags.includes('student') ||
        product.tags.includes('lightweight') ||
        product.tags.includes('battery king')
      ) {
        modeSynergy = 15;
        matchReasons.push(`Student Mode: Lightweight chassis, high battery & compilation capability`);
      } else {
        modeSynergy = 10;
      }
      break;

    case 'gift':
      if (product.tags.includes('gift') || product.badge === 'Popular' || product.rating >= 4.5) {
        modeSynergy = 15;
        matchReasons.push(`Gift Mode: High universal appeal & verified reliability`);
      } else {
        modeSynergy = 10;
      }
      break;

    default:
      modeSynergy = 12;
  }

  // --- 5. Customer Sentiment & Trust (0 - 10 pts) ---
  const ratingScore = Math.min(6, (product.rating / 5) * 6);
  const reviewCountScore = product.reviewCount > 1000 ? 4 : product.reviewCount > 300 ? 3 : 2;
  customerSentiment = Math.round(ratingScore + reviewCountScore);

  if (product.rating >= 4.6 && product.reviewCount >= 500) {
    matchReasons.push(`Strong user sentiment (${product.rating}★ over ${product.reviewCount.toLocaleString()} reviews)`);
  }

  // Calculate total score capped at 100
  const rawScore = queryRelevance + specMatch + budgetFit + modeSynergy + customerSentiment;
  const score = Math.max(45, Math.min(99, rawScore));

  // Determine dynamic qualitative label
  let label = 'Good Match';
  if (score >= 94) {
    label = 'Exceptional Match';
  } else if (score >= 86) {
    label = 'Great Fit';
  } else if (score >= 76) {
    label = 'Good Match';
  } else {
    label = 'Moderate Fit';
  }

  // Compose dynamic AI explanation
  let explanation = '';
  if (score >= 90) {
    explanation = `${product.name} strongly fulfills your search parameters with top-tier ${mode} alignment, impressive hardware capabilities, and positive verified buyer satisfaction.`;
  } else if (score >= 80) {
    explanation = `A well-rounded option providing solid spec coverage and dependable reliability within your active price parameters.`;
  } else {
    explanation = `Meets general requirements but consider trade-offs in specific spec categories or pricing sweet-spots.`;
  }

  // Deduplicate and trim match reasons to top 4
  const uniqueReasons = Array.from(new Set(matchReasons)).slice(0, 4);
  if (uniqueReasons.length === 0) {
    uniqueReasons.push(`${product.rating}★ Buyer Satisfaction`, `Verified Hardware Specs`);
  }

  return {
    score,
    label,
    explanation,
    matchReasons: uniqueReasons,
    breakdown: {
      queryRelevance,
      specMatch,
      budgetFit,
      modeSynergy,
      customerSentiment,
    },
  };
}
