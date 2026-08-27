import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import { db } from './server/db';
import {
  parseShoppingQuery,
  chatWithShoppingAssistant,
  compareProductsWithAI,
  getProductAIAnalysis,
} from './server/gemini';
import { AIShoppingMode } from './src/types';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Log API requests for debugging
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[API] ${req.method} ${req.path}`);
    }
    next();
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // 1. PRODUCTS API
  app.get('/api/products', (req, res) => {
    try {
      const {
        category,
        minPrice,
        maxPrice,
        brand,
        search,
        mode,
        sortBy,
        tag,
        badge,
      } = req.query;

      let list = [...db.getProducts()];

      if (category && category !== 'all') {
        list = list.filter((p) => p.category === category);
      }

      if (minPrice) {
        list = list.filter((p) => p.price >= Number(minPrice));
      }

      if (maxPrice) {
        list = list.filter((p) => p.price <= Number(maxPrice));
      }

      if (brand) {
        const brandStr = String(brand).toLowerCase();
        list = list.filter((p) => p.brand.toLowerCase() === brandStr);
      }

      if (tag) {
        const tagStr = String(tag).toLowerCase();
        list = list.filter((p) => p.tags.some((t) => t.toLowerCase() === tagStr));
      }

      if (badge) {
        list = list.filter((p) => p.badge === badge);
      }

      if (search) {
        const q = String(search).toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q)) ||
            p.bestFor.toLowerCase().includes(q)
        );
      }

      // Mode-based heuristic scoring/boosting
      if (mode) {
        const m = mode as AIShoppingMode;
        if (m === 'budget') {
          list.sort((a, b) => a.price - b.price);
        } else if (m === 'best-quality' || m === 'premium') {
          list.sort((a, b) => b.rating - a.rating || b.price - a.price);
        } else if (m === 'best-value') {
          list.sort((a, b) => b.valueForMoneyScore - a.valueForMoneyScore);
        } else if (m === 'student') {
          list.sort(
            (a, b) =>
              (b.tags.includes('student') || b.tags.includes('coding') ? 1 : 0) -
              (a.tags.includes('student') || a.tags.includes('coding') ? 1 : 0)
          );
        } else if (m === 'gift') {
          list.sort(
            (a, b) =>
              (b.tags.includes('gift') ? 1 : 0) - (a.tags.includes('gift') ? 1 : 0) ||
              a.price - b.price
          );
        }
      }

      // SortBy overrides
      if (sortBy === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else if (sortBy === 'rating') {
        list.sort((a, b) => b.rating - a.rating);
      } else if (sortBy === 'discount') {
        list.sort((a, b) => b.discountPercent - a.discountPercent);
      } else if (sortBy === 'ai-score' || !mode) {
        list.sort((a, b) => b.aiRecommendationScore - a.aiRecommendationScore);
      }

      res.json({ total: list.length, products: list });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Failed to fetch products' });
    }
  });

  app.get('/api/products/:id', (req, res) => {
    const product = db.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  });

  app.get('/api/products/:id/analysis', async (req, res) => {
    const product = db.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    try {
      const analysis = await getProductAIAnalysis(product);
      res.json(analysis);
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Failed to generate product analysis' });
    }
  });

  app.post('/api/products/:id/reviews', (req, res) => {
    const { userName, rating, title, comment } = req.body;
    if (!userName || !rating || !comment) {
      return res.status(400).json({ error: 'Missing required review fields' });
    }
    const newRev = db.addReview(req.params.id, {
      userName,
      rating: Number(rating),
      title: title || 'Customer Review',
      comment,
      verified: true,
      helpfulCount: 0,
    });
    if (!newRev) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(201).json(newRev);
  });

  // 2. CATEGORIES & DEALS
  app.get('/api/categories', (req, res) => {
    const products = db.getProducts();
    const categories = [
      { id: 'laptops', name: 'Laptops & PCs', icon: 'Laptop', count: products.filter((p) => p.category === 'laptops').length },
      { id: 'smartphones', name: 'Smartphones & Tablets', icon: 'Smartphone', count: products.filter((p) => p.category === 'smartphones').length },
      { id: 'audio', name: 'Audio & Headphones', icon: 'Headphones', count: products.filter((p) => p.category === 'audio').length },
      { id: 'wearables', name: 'Smartwatches & Bands', icon: 'Watch', count: products.filter((p) => p.category === 'wearables').length },
      { id: 'gaming', name: 'Gaming Consoles & Gear', icon: 'Gamepad2', count: products.filter((p) => p.category === 'gaming').length },
      { id: 'home-tech', name: 'Smart Home & Tech', icon: 'Home', count: products.filter((p) => p.category === 'home-tech').length },
      { id: 'fashion-footwear', name: 'Running & Footwear', icon: 'Footprints', count: products.filter((p) => p.category === 'fashion-footwear').length },
      { id: 'lifestyle-gifts', name: 'Gifts & Essentials', icon: 'Gift', count: products.filter((p) => p.category === 'lifestyle-gifts').length },
    ];
    res.json(categories);
  });

  app.get('/api/deals', (req, res) => {
    const products = db.getProducts();
    const { category, priceRange } = req.query;

    let deals = products.filter((p) => p.discountPercent >= 15);

    if (category && category !== 'all') {
      if (category === 'student') {
        deals = deals.filter((p) => p.tags.includes('student') || p.tags.includes('coding'));
      } else {
        deals = deals.filter((p) => p.category === category);
      }
    }

    if (priceRange === 'under-1000') {
      deals = deals.filter((p) => p.price <= 1000);
    } else if (priceRange === 'under-5000') {
      deals = deals.filter((p) => p.price <= 5000);
    } else if (priceRange === 'under-10000') {
      deals = deals.filter((p) => p.price <= 10000);
    }

    deals.sort((a, b) => b.discountPercent - a.discountPercent);

    res.json({
      dealsCount: deals.length,
      deals,
    });
  });

  // 3. AI SERVICES (Chat, Natural Search, Compare, Personalized)
  app.post('/api/ai/parse-query', async (req, res) => {
    try {
      const { query } = req.body;
      if (!query || typeof query !== 'string') {
        return res.status(400).json({ error: 'Query string is required' });
      }
      const structuredFilter = await parseShoppingQuery(query);
      res.json(structuredFilter);
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Failed to parse query' });
    }
  });

  app.post('/api/ai/chat', async (req, res) => {
    try {
      const { messages, currentMessage, shoppingMode, userId } = req.body;
      if (!currentMessage) {
        return res.status(400).json({ error: 'currentMessage is required' });
      }

      const user = userId ? db.getUser(userId) : undefined;
      if (userId) {
        db.recordSearchQuery(userId, currentMessage);
      }

      const result = await chatWithShoppingAssistant({
        messages: messages || [],
        currentMessage,
        shoppingMode,
        userPreferences: user?.preferences,
      });

      // Enrich recommended product objects
      const fullProducts = db.getProductsByIds(result.recommendedProductIds);

      res.json({
        ...result,
        recommendedProducts: fullProducts,
      });
    } catch (err: any) {
      console.error('[API /api/ai/chat Error]:', err);
      res.status(500).json({
        error: err.message || 'AI assistant error',
        details: err?.status ? `Status: ${err.status}` : undefined,
      });
    }
  });

  app.post('/api/ai/compare', async (req, res) => {
    try {
      const { productIds } = req.body;
      if (!Array.isArray(productIds) || productIds.length < 2) {
        return res.status(400).json({ error: 'productIds array with at least 2 IDs is required' });
      }

      const products = db.getProductsByIds(productIds);
      if (products.length < 2) {
        return res.status(404).json({ error: 'Could not find all requested products' });
      }

      const verdict = await compareProductsWithAI(productIds);
      res.json({ products, verdict });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Comparison failed' });
    }
  });

  app.get('/api/ai/personalized', (req, res) => {
    const { userId } = req.query;
    const allProducts = db.getProducts();
    const user = userId ? db.getUser(String(userId)) : db.getUser('usr-default');

    // 1. Recommended for you (based on user preferred category and budget)
    const targetCat = user?.preferences?.targetCategory;
    const budgetMax = user?.preferences?.budgetMax || 100000;
    let recommendedForYou = allProducts.filter((p) => {
      if (targetCat && p.category === targetCat) return true;
      return p.price <= budgetMax;
    }).slice(0, 4);

    // 2. Because you viewed
    const recentlyViewed = db.getProductsByIds(user?.recentlyViewedIds || ['prod-lap-01', 'prod-aud-01']);
    const viewedCategories = new Set(recentlyViewed.map((p) => p.category));
    let becauseYouViewed = allProducts
      .filter((p) => viewedCategories.has(p.category) && !recentlyViewed.some((v) => v.id === p.id))
      .slice(0, 4);
    if (becauseYouViewed.length === 0) {
      becauseYouViewed = allProducts.filter((p) => p.badge === 'Popular').slice(0, 4);
    }

    // 3. Trending near you (high ratings and reviews)
    const trending = [...allProducts].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 4);

    // 4. Best Deals (high discounts)
    const bestDeals = [...allProducts].sort((a, b) => b.discountPercent - a.discountPercent).slice(0, 4);

    // 5. AI Picks (highest AI recommendation score)
    const aiPicks = [...allProducts].sort((a, b) => b.aiRecommendationScore - a.aiRecommendationScore).slice(0, 4);

    res.json({
      recommendedForYou,
      becauseYouViewed,
      trending,
      bestDeals,
      aiPicks,
    });
  });

  // 4. USER & AUTH
  app.get('/api/user/profile', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-default';
    const user = db.getUser(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  });

  app.put('/api/user/preferences', (req, res) => {
    const { userId, preferences } = req.body;
    const uid = userId || 'usr-default';
    const updated = db.updateUserPreferences(uid, preferences);
    if (!updated) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(updated);
  });

  app.post('/api/user/view', (req, res) => {
    const { userId, productId } = req.body;
    const uid = userId || 'usr-default';
    db.recordViewedProduct(uid, productId);
    res.json({ success: true });
  });

  app.post('/api/user/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }
    const user = db.verifyUser(email, password);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    res.json({ user, token: `token-${user.id}` });
  });

  app.post('/api/user/signup', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email and password required' });
    }
    try {
      const newUser = db.registerUser(name, email, password);
      res.status(201).json({ user: newUser, token: `token-${newUser.id}` });
    } catch (err: any) {
      res.status(400).json({ error: err.message || 'Registration failed' });
    }
  });

  // 5. CART & WISHLIST
  app.get('/api/cart', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-default';
    res.json(db.getCart(userId));
  });

  app.post('/api/cart', (req, res) => {
    const { userId, productId, quantity } = req.body;
    const uid = userId || 'usr-default';
    const cart = db.addToCart(uid, productId, quantity || 1);
    res.json(cart);
  });

  app.put('/api/cart', (req, res) => {
    const { userId, productId, quantity } = req.body;
    const uid = userId || 'usr-default';
    const cart = db.updateCartQuantity(uid, productId, quantity);
    res.json(cart);
  });

  app.delete('/api/cart/:productId', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-default';
    const cart = db.removeFromCart(userId, req.params.productId);
    res.json(cart);
  });

  app.delete('/api/cart', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-default';
    const cart = db.clearCart(userId);
    res.json(cart);
  });

  app.get('/api/wishlist', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-default';
    res.json(db.getWishlist(userId));
  });

  app.post('/api/wishlist', (req, res) => {
    const { userId, productId } = req.body;
    const uid = userId || 'usr-default';
    const list = db.addToWishlist(uid, productId);
    res.json(list);
  });

  app.delete('/api/wishlist/:productId', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-default';
    const list = db.removeFromWishlist(userId, req.params.productId);
    res.json(list);
  });

  // 6. ORDERS
  app.get('/api/orders', (req, res) => {
    const userId = (req.query.userId as string) || 'usr-default';
    res.json(db.getOrders(userId));
  });

  app.post('/api/orders', (req, res) => {
    const { userId, orderData } = req.body;
    const uid = userId || 'usr-default';
    if (!orderData || !orderData.items || orderData.items.length === 0) {
      return res.status(400).json({ error: 'Order must contain items' });
    }
    const order = db.createOrder(uid, orderData);
    res.status(201).json(order);
  });

  // Vite middleware in dev or static files in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ShopMate AI Server] running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
});
