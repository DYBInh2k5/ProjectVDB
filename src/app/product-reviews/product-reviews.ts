import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Firestore, collection, query, where, orderBy, getDocs, addDoc, Timestamp } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';
import { Review } from '../models/review';

@Component({
  selector: 'app-product-reviews',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './product-reviews.html',
  styleUrls: ['./product-reviews.css']
})
export class ProductReviewsComponent {
  private route = inject(ActivatedRoute);
  private db = inject(Firestore);
  private auth = inject(Auth);
  private fb = inject(FormBuilder);

  productId = '';
  reviews: Review[] = [];
  loading = true;
  submitting = false;
  error: string | null = null;
  success: string | null = null;
  hoveredRating = 0;

  reviewForm = this.fb.group({
    rating: [0, [Validators.required, Validators.min(1), Validators.max(5)]],
    title: ['', [Validators.required, Validators.minLength(3)]],
    comment: ['', [Validators.required, Validators.minLength(10)]]
  });

  constructor() {
    this.route.paramMap.subscribe(async (p) => {
      this.productId = p.get('id') || '';
      if (this.productId) {
        await this.loadReviews();
      }
    });
  }

  async loadReviews() {
    try {
      this.loading = true;
      const q = query(
        collection(this.db, 'reviews'),
        where('productId', '==', this.productId),
        orderBy('createdAt', 'desc')
      );
      const snap = await getDocs(q);
      this.reviews = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Review));
    } catch (e: any) {
      this.error = e?.message || 'Không thể tải đánh giá';
    } finally {
      this.loading = false;
    }
  }

  setRating(rating: number) {
    this.reviewForm.patchValue({ rating });
  }

  setHoverRating(rating: number) {
    this.hoveredRating = rating;
  }

  getStarClass(star: number): string {
    const rating = this.hoveredRating || this.reviewForm.value.rating || 0;
    return star <= rating ? 'fas fa-star text-warning' : 'far fa-star text-muted';
  }

  async submitReview() {
    if (!this.reviewForm.valid) {
      this.error = 'Vui lòng điền đầy đủ thông tin và chọn số sao';
      return;
    }

    const user = this.auth.currentUser;
    if (!user) {
      this.error = 'Bạn cần đăng nhập để đánh giá';
      return;
    }

    this.submitting = true;
    this.error = null;
    this.success = null;

    try {
      const val = this.reviewForm.value;
      const newReview: Omit<Review, 'id'> = {
        productId: this.productId,
        userId: user.uid,
        userName: user.displayName || user.email || 'Anonymous',
        userAvatar: user.photoURL || undefined,
        rating: val.rating || 0,
        title: val.title || '',
        comment: val.comment || '',
        createdAt: Timestamp.now()
      };

      await addDoc(collection(this.db, 'reviews'), newReview);
      this.success = 'Đã gửi đánh giá thành công!';
      this.reviewForm.reset();
      await this.loadReviews();
    } catch (e: any) {
      this.error = e?.message || 'Không thể gửi đánh giá';
    } finally {
      this.submitting = false;
    }
  }

  getAverageRating(): number {
    if (!this.reviews.length) return 0;
    const sum = this.reviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / this.reviews.length;
  }

  getRatingStars(rating: number): string[] {
    return Array(5).fill('far fa-star').map((_, i) => i < Math.round(rating) ? 'fas fa-star text-warning' : 'far fa-star text-muted');
  }
}
