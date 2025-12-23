import { Timestamp } from '@angular/fire/firestore';

export interface Review {
  id?: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1-5 stars
  title: string;
  comment: string;
  createdAt: Timestamp;
  updatedAt?: Timestamp;
}
