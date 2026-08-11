export interface ProductSummary {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  category: string;
  profile: string;
  material: string;
  palette: string;
  keys: string[];
  badge?: string;
}

export interface Review {
  id: number;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ProductDetail extends ProductSummary {
  reviews: Review[];
}
