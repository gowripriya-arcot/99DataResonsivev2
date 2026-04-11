export function getCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem("currentUser") || "null");
    } catch {
      return null;
    }
  }
  
  export function getUserIdentity() {
    const user = getCurrentUser();
    return user?.id || user?.email || null;
  }
  
  function getScopedKey(prefix) {
    const identity = getUserIdentity();
    return identity ? `${prefix}_${identity}` : null;
  }
  
  function getGlobalKey(prefix) {
    return `${prefix}_global`;
  }
  
  function readJson(key, fallback) {
    if (!key) return fallback;
    try {
      return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
    } catch {
      return fallback;
    }
  }
  
  function writeJson(key, value) {
    if (!key) return;
    localStorage.setItem(key, JSON.stringify(value));
  }
  
  export function getCartKey() {
    return getScopedKey("cart");
  }
  
  export function getBoughtKey() {
    return getScopedKey("bought");
  }
  
  export function getWishlistKey() {
    return getScopedKey("wishlist");
  }
  
  export function getLikedKey() {
    return getScopedKey("liked_products");
  }
  
  export function getUserRatingsKey() {
    return getScopedKey("product_ratings");
  }
  
  export function getCommentsKey() {
    return getGlobalKey("product_comments");
  }
  
  export function getLikesCountKey() {
    return getGlobalKey("product_likes_count");
  }
  
  export function getRatingStatsKey() {
    return getGlobalKey("product_rating_stats");
  }
  
  export function getCartItems() {
    return readJson(getCartKey(), []);
  }
  
  export function setCartItems(items) {
    writeJson(getCartKey(), Array.isArray(items) ? items : []);
  }
  
  export function isInCart(productId) {
    return getCartItems().some((item) => String(item.id) === String(productId));
  }
  
  export function addToCart(product) {
    const items = getCartItems();
    const exists = items.some((item) => String(item.id) === String(product.id));
    if (exists) return false;
  
    const updated = [
      ...items,
      {
        id: product.id,
        title: product.title,
        image: product.image || "",
        price: product.price,
        oldPrice: product.oldPrice || "",
        category: product.category || "",
        state: product.state || "",
        city: product.city || "",
        town: product.town || "",
        area: product.area || "",
      },
    ];
  
    setCartItems(updated);
    window.dispatchEvent(new Event("cartUpdated"));
    return true;
  }
  
  export function removeFromCart(productId) {
    const items = getCartItems();
    const updated = items.filter((item) => String(item.id) !== String(productId));
    setCartItems(updated);
    window.dispatchEvent(new Event("cartUpdated"));
    return true;
  }
  
  export function toggleCartItem(product) {
    if (isInCart(product.id)) {
      removeFromCart(product.id);
      return false;
    }
    addToCart(product);
    return true;
  }
  
  export function getBoughtItems() {
    return readJson(getBoughtKey(), []);
  }
  
  export function setBoughtItems(items) {
    writeJson(getBoughtKey(), Array.isArray(items) ? items : []);
  }
  
  export function isBought(productId) {
    return getBoughtItems().some((id) => String(id) === String(productId));
  }
  
  export function addBoughtItem(productId) {
    const bought = getBoughtItems();
    if (bought.some((id) => String(id) === String(productId))) return false;
    const updated = [...bought, productId];
    setBoughtItems(updated);
    window.dispatchEvent(new Event("purchasedUpdated"));
    return true;
  }
  
  export function addManyBoughtItems(productIds) {
    const bought = getBoughtItems();
    const merged = [...new Set([...bought, ...productIds])];
    setBoughtItems(merged);
    window.dispatchEvent(new Event("purchasedUpdated"));
  }
  
  export function getWishlistItems() {
    return readJson(getWishlistKey(), []);
  }
  
  export function setWishlistItems(items) {
    writeJson(getWishlistKey(), Array.isArray(items) ? items : []);
  }
  
  export function isInWishlist(productId) {
    return getWishlistItems().some((id) => String(id) === String(productId));
  }
  
  export function toggleWishlistItem(productId) {
    const items = getWishlistItems();
    const exists = items.some((id) => String(id) === String(productId));
    const updated = exists
      ? items.filter((id) => String(id) !== String(productId))
      : [...items, productId];
  
    setWishlistItems(updated);
    window.dispatchEvent(new Event("wishlistUpdated"));
    return !exists;
  }
  
  export function getLikedProducts() {
    return readJson(getLikedKey(), []);
  }
  
  export function isProductLiked(productId) {
    return getLikedProducts().some((id) => String(id) === String(productId));
  }
  
  export function getLikeCount(productId) {
    const counts = readJson(getLikesCountKey(), {});
    return Number(counts[String(productId)] || 0);
  }
  
  export function toggleProductLike(productId) {
    const liked = getLikedProducts();
    const counts = readJson(getLikesCountKey(), {});
    const key = String(productId);
    const exists = liked.some((id) => String(id) === key);
  
    const updatedLiked = exists
      ? liked.filter((id) => String(id) !== key)
      : [...liked, productId];
  
    const currentCount = Number(counts[key] || 0);
    counts[key] = exists ? Math.max(0, currentCount - 1) : currentCount + 1;
  
    writeJson(getLikedKey(), updatedLiked);
    writeJson(getLikesCountKey(), counts);
    window.dispatchEvent(new Event("likesUpdated"));
  
    return {
      liked: !exists,
      count: counts[key],
    };
  }
  
  export function getUserRatings() {
    return readJson(getUserRatingsKey(), {});
  }
  
  export function getProductRating(productId) {
    const stats = readJson(getRatingStatsKey(), {});
    const item = stats[String(productId)] || { total: 0, count: 0 };
    return {
      average: item.count ? Number((item.total / item.count).toFixed(1)) : 0,
      count: item.count || 0,
    };
  }
  
  export function getMyRating(productId) {
    const ratings = getUserRatings();
    return Number(ratings[String(productId)] || 0);
  }
  
  export function rateProduct(productId, rating) {
    const safeRating = Math.max(1, Math.min(5, Number(rating) || 0));
    if (!safeRating) return;
  
    const ratings = getUserRatings();
    const stats = readJson(getRatingStatsKey(), {});
    const key = String(productId);
  
    const previousRating = Number(ratings[key] || 0);
    const currentStats = stats[key] || { total: 0, count: 0 };
  
    if (previousRating > 0) {
      currentStats.total = currentStats.total - previousRating + safeRating;
    } else {
      currentStats.total += safeRating;
      currentStats.count += 1;
    }
  
    ratings[key] = safeRating;
    stats[key] = currentStats;
  
    writeJson(getUserRatingsKey(), ratings);
    writeJson(getRatingStatsKey(), stats);
    window.dispatchEvent(new Event("ratingsUpdated"));
  }
  
  export function getProductComments(productId) {
    const allComments = readJson(getCommentsKey(), {});
    return Array.isArray(allComments[String(productId)])
      ? allComments[String(productId)]
      : [];
  }
  
  export function addProductComment(productId, commentText) {
    const text = String(commentText || "").trim();
    const user = getCurrentUser();
  
    if (!text) return false;
  
    const allComments = readJson(getCommentsKey(), {});
    const key = String(productId);
    const itemComments = Array.isArray(allComments[key]) ? allComments[key] : [];
  
    itemComments.unshift({
      id: Date.now(),
      userName: user?.fullName || user?.name || "User",
      userEmail: user?.email || "",
      text,
      createdAt: new Date().toISOString(),
    });
  
    allComments[key] = itemComments;
    writeJson(getCommentsKey(), allComments);
    window.dispatchEvent(new Event("commentsUpdated"));
    return true;
  }