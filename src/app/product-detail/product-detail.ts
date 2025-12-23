import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Firestore, doc, docData } from '@angular/fire/firestore';
import { Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.html'
})
export class ProductDetailComponent {
  private route = inject(ActivatedRoute);
  private firestore = inject(Firestore);

  productId: string = '';
  item$!: Observable<any>;

  constructor() {
    this.item$ = this.route.paramMap.pipe(
      switchMap((params) => {
        const id = params.get('id') || '';
        this.productId = id;
        const ref = doc(this.firestore, 'items', id);
        return docData(ref, { idField: 'docid' });
      })
    );
  }
}
