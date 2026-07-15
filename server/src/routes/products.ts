import { Router } from 'express';

const router = Router();

// TODO: GET /api/products - list products
router.get('/', (_req, res) => {
  // TODO: implement
});

// TODO: GET /api/products/:id - get product by id
router.get('/:id', (_req, res) => {
  // TODO: implement
});

export { router as productsRouter };
