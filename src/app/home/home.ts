import { Component, Injectable, inject } from '@angular/core';
import { Firestore, addDoc, collection, collectionData, deleteDoc, doc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Timestamp } from '@angular/fire/firestore';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

export interface Item { 
  docid?: string; 
  name: string;
  id?: string;
  description?: string;
  price?: number;
  quantity?: number;
  status?: string;
  createdAt?: any;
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

@Component({
  selector: 'app-home',
  standalone: true, 
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  title = 'app4';
  firestore: Firestore = inject(Firestore)
  items: Observable<any[]>;
  items2: any[] = [];

  showPopup = false;
  newItemName = '';
  
  // Edit mode
  editMode = false;
  editingItem: any = null;
  
  // Loading states
  isSubmitting = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  
  // Filter states
  allItems: any[] = [];
  filteredItems: any[] = [];
  filterCategory: string = '';
  filterBrand: string = '';
  filterStatus: string = '';
  filterMinPrice: number | null = null;
  filterMaxPrice: number | null = null;
  filterMinRating: number | null = null;
  searchQuery: string = '';
  private searchDebounce: any; // for debouncing search input
  private router = inject(Router); // To update query params
  private route = inject(ActivatedRoute); // To read query params
  private initializedFromQuery = false; // To avoid re-initializing filters multiple times
  
  // Pagination
  currentPage = 1;
  pageSize = 10;
  pageSizes = [5, 10, 20, 50, 100];
  paginatedItems: any[] = [];
  
  get totalPages(): number {
    return Math.ceil(this.filteredItems.length / this.pageSize);
  }
  
  get pageNumbers(): number[] {
    return Array(this.totalPages).fill(0).map((_, i) => i + 1);
  }
  
  // Get unique values for filters
  get categories(): string[] {
    return [...new Set(this.allItems.map(i => i.category).filter(c => c))];
  }
  get brands(): string[] {
    return [...new Set(this.allItems.map(i => i.brand).filter(b => b))];
  }



  constructor() {
    const aCollection = collection(this.firestore, 'items')
    this.items = collectionData(aCollection,{ idField: 'docid'}) as Observable<any[]>;
    console.log("Subscribe to items ",this.items);

    // Subscribe to items and apply filters
    this.items.subscribe(data => {
      this.allItems = data || [];
      // Initialize filters from query params once
      if (!this.initializedFromQuery) {
        const qp = this.route.snapshot.queryParamMap;
        const q = qp.get('q');
        const cat = qp.get('cat');
        const brand = qp.get('brand');
        const status = qp.get('status');
        const minP = qp.get('minP');
        const maxP = qp.get('maxP');
        const minR = qp.get('minR');
        if (q !== null) this.searchQuery = q;
        if (cat !== null) this.filterCategory = cat;
        if (brand !== null) this.filterBrand = brand;
        if (status !== null) this.filterStatus = status;
        if (minP !== null) this.filterMinPrice = minP === '' ? null : Number(minP);
        if (maxP !== null) this.filterMaxPrice = maxP === '' ? null : Number(maxP);
        if (minR !== null) this.filterMinRating = minR === '' ? null : Number(minR);
        this.initializedFromQuery = true;
      }
      this.applyFilters();
    });
  }
  
  applyFilters(): void {
    let filtered = [...this.allItems]; // Start with all items
    
    // Search by name, description, SKU
    if (this.searchQuery.trim()) { 
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.name?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.sku?.toLowerCase().includes(q) ||
        item.brand?.toLowerCase().includes(q)
      );
    }
    
    // Filter by category
    if (this.filterCategory) {
      filtered = filtered.filter(item => item.category === this.filterCategory); 
    }
    
    // Filter by brand
    if (this.filterBrand) {
      filtered = filtered.filter(item => item.brand === this.filterBrand);
    }
    
    // Filter by status
    if (this.filterStatus) {
      filtered = filtered.filter(item => item.status === this.filterStatus);
    }
    
    // Filter by price range
    if (this.filterMinPrice !== null && this.filterMinPrice >= 0) {
      filtered = filtered.filter(item => (item.price || 0) >= this.filterMinPrice!);
    }
    if (this.filterMaxPrice !== null && this.filterMaxPrice >= 0) {
      filtered = filtered.filter(item => (item.price || 0) <= this.filterMaxPrice!);
    }
    
    // Filter by rating
    if (this.filterMinRating !== null && this.filterMinRating > 0) {
      filtered = filtered.filter(item => (item.rating || 0) >= this.filterMinRating!);
    }
    
    this.filteredItems = filtered;
    this.currentPage = 1; // Reset to first page when filters change
    this.updatePagination();
  }
  
  updatePagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedItems = this.filteredItems.slice(start, end);
  }
  
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }
  
  changePageSize(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.updatePagination();
  }

  private syncQueryParams(): void {
    const params: any = {};
    if (this.searchQuery?.trim()) params.q = this.searchQuery.trim();
    if (this.filterCategory) params.cat = this.filterCategory;
    if (this.filterBrand) params.brand = this.filterBrand;
    if (this.filterStatus) params.status = this.filterStatus;
    if (this.filterMinPrice !== null && this.filterMinPrice >= 0) params.minP = String(this.filterMinPrice);
    if (this.filterMaxPrice !== null && this.filterMaxPrice >= 0) params.maxP = String(this.filterMaxPrice);
    if (this.filterMinRating !== null && this.filterMinRating > 0) params.minR = String(this.filterMinRating);

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: params
    });
  }

  applyFiltersAndSync(): void {
    this.applyFilters();
    this.syncQueryParams();
  }

  onSearchInput(): void {
    if (this.searchDebounce) {
      clearTimeout(this.searchDebounce);
    }
    this.searchDebounce = setTimeout(() => {
      this.applyFiltersAndSync();
    }, 300);
  }
  
  clearFilters(): void {
    this.searchQuery = '';
    this.filterCategory = '';
    this.filterBrand = '';
    this.filterStatus = '';
    this.filterMinPrice = null;
    this.filterMaxPrice = null;
    this.filterMinRating = null;
    this.applyFiltersAndSync();
  }
  async addItem(itemName: string) {
    if (!itemName || itemName.trim() === '') {
      alert('Vui lòng nhập tên sản phẩm!');
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    try {
      const newItem: any = {
        name: itemName,
        description: '',
        price: 0,
        quantity: 0,
        status: 'in-stock',
        category: '',
        brand: '',
        sku: '',
        imageUrl: '',
        originalPrice: 0,
        discount: 0,
        supplier: '',
        cost: 0,
        profit: 0,
        minStock: 0,
        maxStock: 0,
        warehouse: '',
        viewCount: 0,
        soldCount: 0,
        rating: 0,
        reviewCount: 0,
        tags: [],
        featured: false,
        available: true,
        createdAt: Timestamp.now()
      };

      const aCollection = collection(this.firestore, 'items');
      const newDocRef = await addDoc(aCollection, newItem);
      
      console.log('New item added with ID:', newDocRef.id);
      this.successMessage = 'Thêm sản phẩm thành công!';
      this.showPopup = false;
      this.newItemName = '';
      
      setTimeout(() => {
        this.successMessage = null;
      }, 3000);
    } catch (error) {
      console.error('Error adding item:', error);
      this.errorMessage = 'Lỗi khi thêm sản phẩm!';
    } finally {
      this.isSubmitting = false;
    }
  }

  async updateItem(idocid: string) {
    const aCollection = collection(this.firestore, 'items');
    console.log('Updating document with ID:', idocid);
    const docRef = doc(aCollection, idocid);
    await updateDoc(docRef, { name: 'Updated Item' });
  }
  
  async deleteItem(idocid: string) {
    if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    try {
      const aCollection = collection(this.firestore, 'items');
      const docRef = doc(aCollection, idocid);
      await deleteDoc(docRef);
      
      console.log('Item deleted successfully');
      this.successMessage = 'Xóa sản phẩm thành công!';
      
      setTimeout(() => {
        this.successMessage = null;
      }, 3000);
    } catch (error) {
      console.error('Error deleting item:', error);
      this.errorMessage = 'Lỗi khi xóa sản phẩm!';
    } finally {
      this.isSubmitting = false;
    }
  }

  startEdit(item: any) {
    this.editMode = true;
    // Deep copy để tránh thay đổi object gốc
    this.editingItem = JSON.parse(JSON.stringify(item));
    if (!this.editingItem.tags) {
      this.editingItem.tags = [];
    }
    this.errorMessage = null;
  }

  cancelEdit() {
    this.editMode = false;
    this.editingItem = null;
    this.errorMessage = null;
  }

  async saveEdit() {
    if (!this.editingItem || !this.editingItem.docid) {
      this.errorMessage = 'Không tìm thấy sản phẩm để cập nhật!';
      return;
    }

    if (!this.editingItem.name || this.editingItem.name.trim() === '') {
      this.errorMessage = 'Tên sản phẩm không được để trống!';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = null;

    try {
      const aCollection = collection(this.firestore, 'items');
      const docRef = doc(aCollection, this.editingItem.docid);
      
      // Tính toán lợi nhuận
      const price = Number(this.editingItem.price) || 0;
      const cost = Number(this.editingItem.cost) || 0;
      const profit = price - cost;

      const updateData: any = {
        name: this.editingItem.name.trim(),
        description: this.editingItem.description || '',
        price: price,
        quantity: Number(this.editingItem.quantity) || 0,
        status: this.editingItem.status || 'in-stock',
        category: this.editingItem.category || '',
        brand: this.editingItem.brand || '',
        sku: this.editingItem.sku || '',
        imageUrl: this.editingItem.imageUrl || '',
        originalPrice: Number(this.editingItem.originalPrice) || 0,
        discount: Number(this.editingItem.discount) || 0,
        supplier: this.editingItem.supplier || '',
        cost: cost,
        profit: profit,
        minStock: Number(this.editingItem.minStock) || 0,
        maxStock: Number(this.editingItem.maxStock) || 0,
        warehouse: this.editingItem.warehouse || '',
        viewCount: Number(this.editingItem.viewCount) || 0,
        soldCount: Number(this.editingItem.soldCount) || 0,
        rating: Number(this.editingItem.rating) || 0,
        reviewCount: Number(this.editingItem.reviewCount) || 0,
        tags: Array.isArray(this.editingItem.tags) ? this.editingItem.tags : [],
        featured: Boolean(this.editingItem.featured),
        available: this.editingItem.available !== false,
        updatedAt: Timestamp.now()
      };

      await updateDoc(docRef, updateData);
      
      console.log('Item updated successfully');
      this.successMessage = 'Cập nhật sản phẩm thành công!';
      this.cancelEdit();
      
      setTimeout(() => {
        this.successMessage = null;
      }, 3000);
    } catch (error) {
      console.error('Error updating item:', error);
      this.errorMessage = 'Lỗi khi cập nhật sản phẩm: ' + (error as any).message;
    } finally {
      this.isSubmitting = false;
    }
  }


  
}
