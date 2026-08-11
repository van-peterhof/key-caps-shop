import { Router } from 'express';
import { db } from '../db/index.js';
import type { ProductDetail, ProductSummary, Review } from '../types/product.js';

const router = Router();

interface ProductSummaryRow {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  rating: number;
  review_count: number;
  category: string;
  profile: string;
  material: string;
  palette: string;
  keys: string;
  badge: string | null;
}

interface ProductRow {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  profile: string;
  material: string;
  palette: string;
  keys: string;
  badge: string | null;
}

interface ReviewRow {
  id: number;
  author_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

interface AggregateRow {
  rating: number;
  review_count: number;
}

function mapProductSummary(row: ProductSummaryRow): ProductSummary {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: row.price,
    imageUrl: row.image_url,
    rating: row.rating,
    reviewCount: row.review_count,
    category: row.category,
    profile: row.profile,
    material: row.material,
    palette: row.palette,
    keys: parseKeys(row.keys),
    ...(row.badge ? { badge: row.badge } : {}),
  };
}

function parseKeys(value: string): string[] {
  const keys: unknown = JSON.parse(value);
  if (!Array.isArray(keys) || !keys.every((key) => typeof key === 'string')) {
    throw new Error('Invalid product keys in database');
  }
  return keys;
}

function mapReview(row: ReviewRow): Review {
  return {
    id: row.id,
    authorName: row.author_name,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at,
  };
}

const listProductsStmt = db.prepare(`
  SELECT
    p.id,
    p.name,
    p.description,
    p.price,
    p.image_url,
    p.category,
    p.profile,
    p.material,
    p.palette,
    p.keys,
    p.badge,
    COALESCE(ROUND(AVG(r.rating), 1), 0) AS rating,
    COUNT(r.id) AS review_count
  FROM products p
  LEFT JOIN reviews r ON r.product_id = p.id
  GROUP BY p.id
  ORDER BY p.id
`);

const getProductStmt = db.prepare(`
  SELECT id, name, description, price, image_url, category, profile, material, palette, keys, badge
  FROM products
  WHERE id = ?
`);

const getReviewsStmt = db.prepare(`
  SELECT id, author_name, rating, comment, created_at
  FROM reviews
  WHERE product_id = ?
  ORDER BY created_at DESC
`);

const getAggregateStmt = db.prepare(`
  SELECT COALESCE(ROUND(AVG(rating), 1), 0) AS rating, COUNT(*) AS review_count
  FROM reviews
  WHERE product_id = ?
`);

router.get('/', (_req, res) => {
  const rows = listProductsStmt.all() as ProductSummaryRow[];
  res.json(rows.map(mapProductSummary));
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid product id' });
    return;
  }

  const product = getProductStmt.get(id) as ProductRow | undefined;
  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }

  const aggregate = getAggregateStmt.get(id) as AggregateRow;
  const reviews = (getReviewsStmt.all(id) as ReviewRow[]).map(mapReview);

  const detail: ProductDetail = {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price,
    imageUrl: product.image_url,
    rating: aggregate.rating,
    reviewCount: aggregate.review_count,
    category: product.category,
    profile: product.profile,
    material: product.material,
    palette: product.palette,
    keys: parseKeys(product.keys),
    ...(product.badge ? { badge: product.badge } : {}),
    reviews,
  };

  res.json(detail);
});

export { router as productsRouter };
