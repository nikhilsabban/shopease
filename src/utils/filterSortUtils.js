/**
 * Filters products according to user criteria.
 * @param {Array} products - List of all products
 * @param {Object} filters - Active filter settings
 * @returns {Array} Filtered list of products
 */
export function filterProducts(products, filters) {
  if (!products || !Array.isArray(products)) return [];

  const {
    category = "All",
    priceRange = [0, 500],
    searchQuery = "",
    minRating = 0,
    inStockOnly = false
  } = filters;

  return products.filter((product) => {
    // Category match
    if (category !== "All" && product.category !== category) {
      return false;
    }

    // Price range match
    const minPrice = priceRange[0] ?? 0;
    const maxPrice = priceRange[1] ?? Infinity;
    if (product.price < minPrice || product.price > maxPrice) {
      return false;
    }

    // Search query match
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      const matchName = product.name.toLowerCase().includes(q);
      const matchCat = product.category.toLowerCase().includes(q);
      const matchDesc = product.description ? product.description.toLowerCase().includes(q) : false;
      if (!matchName && !matchCat && !matchDesc) {
        return false;
      }
    }

    // Min rating match
    if (minRating > 0 && product.rating < minRating) {
      return false;
    }

    // In stock filter
    if (inStockOnly && !product.inStock) {
      return false;
    }

    return true;
  });
}

/**
 * Sorts filtered products by field and order.
 * @param {Array} products - List of products to sort
 * @param {string} sortKey - Sorting identifier (e.g. 'price-asc', 'price-desc', 'name-asc', 'name-desc', 'rating-desc')
 * @returns {Array} New sorted array of products
 */
export function sortProducts(products, sortKey) {
  if (!products || !Array.isArray(products)) return [];

  const sortedList = [...products];

  switch (sortKey) {
    case "price-asc":
      return sortedList.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sortedList.sort((a, b) => b.price - a.price);
    case "name-asc":
      return sortedList.sort((a, b) => a.name.localeCompare(b.name));
    case "name-desc":
      return sortedList.sort((a, b) => b.name.localeCompare(a.name));
    case "rating-desc":
      return sortedList.sort((a, b) => b.rating - a.rating);
    case "popularity":
      return sortedList.sort((a, b) => b.reviewCount - a.reviewCount);
    default:
      return sortedList;
  }
}
