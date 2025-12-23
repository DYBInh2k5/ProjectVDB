export interface Item {
  id: string;
  name: string;
  description?: string;
  price?: number;
  quantity?: number;
  status?: string;
  createdAt?: any; // Firebase Timestamp
  // Thông tin cơ bản
  category?: string;
  brand?: string;
  sku?: string;
  imageUrl?: string;
  // Thông tin kinh doanh
  originalPrice?: number;
  discount?: number;
  supplier?: string;
  cost?: number;
  profit?: number;
  // Quản lý kho
  minStock?: number;
  maxStock?: number;
  warehouse?: string;
  expiryDate?: any;
  // Tracking
  updatedAt?: any;
  viewCount?: number;
  soldCount?: number;
  rating?: number;
  reviewCount?: number;
  // Phân loại
  tags?: string[];
  featured?: boolean;
  available?: boolean;
}