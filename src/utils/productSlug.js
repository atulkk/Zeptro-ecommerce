// Function to convert product title to URL-friendly slug
export const createProductSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/[^\w-]/g, "") // Remove special characters
    .replace(/-+/g, "-"); // Replace multiple hyphens with single hyphen
};

// Function to convert slug back to find product by title
export const findProductBySlug = (slug, products) => {
  return products.find(
    (product) => createProductSlug(product.title) === slug
  );
};
