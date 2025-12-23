import { Component, ChangeDetectorRef, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ItemService } from '../services/item';
import { ItemRefreshService } from '../services/item-refresh.service';
import { Item } from '../models/item';

@Component({
  selector: 'app-item-node',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  templateUrl: './item-node.html',
  styleUrls: ['./item-node.css']
})
export class ItemNode implements OnInit {
  private itemService = inject(ItemService);
  private fb = inject(FormBuilder);
  private refreshService = inject(ItemRefreshService);
  private cdr = inject(ChangeDetectorRef);

  items: Item[] = [];
  filteredItems: Item[] = [];
  paginatedItems: Item[] = [];
  searchQuery: string = '';
  filterStatus: string = '';
  filterCategory: string = '';
  filterMinPrice: number | null = null;
  filterMaxPrice: number | null = null;
  categories: string[] = [];
  currentPage = 1;
  pageSize = 10;
  pageSizes = [5, 10, 20, 50];
  editMode = false;
  editFrm = this.fb.group({
    id: [''],
    name: ['', [Validators.required]],
    description: [''],
    price: [0, [Validators.min(0)]],
    quantity: [0, [Validators.min(0)]],
    status: ['in-stock']
  });

  ngOnInit(): void {
    this.load();
    // Subscribe to refresh events
    this.refreshService.refresh$.subscribe(() => {
      console.log('Refresh triggered, reloading items...');
      this.load();
    });
  }

  load(): void {
    this.itemService.getItems().subscribe({
      next: (items) => {
        console.log('items from server', items);
        this.items = items || [];
        this.categories = Array.from(new Set((this.items || []).map(it => it.category).filter(Boolean) as string[]));
        this.applyFilter();
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to load items', err)
    });
  }

  applyFilter(): void {
    const q = (this.searchQuery || '').trim().toLowerCase();
    let data = [...this.items];

    const minPrice = this.filterMinPrice !== null && this.filterMinPrice !== undefined ? Number(this.filterMinPrice) : null;
    const maxPrice = this.filterMaxPrice !== null && this.filterMaxPrice !== undefined ? Number(this.filterMaxPrice) : null;

    if (q) {
      data = data.filter(it =>
        it.name?.toLowerCase().includes(q) ||
        it.id?.toLowerCase().includes(q)
      );
    }

    if (this.filterStatus) {
      data = data.filter(it => (it.status || '') === this.filterStatus);
    }

    if (this.filterCategory) {
      data = data.filter(it => (it.category || '') === this.filterCategory);
    }

    if (minPrice !== null && minPrice >= 0) {
      data = data.filter(it => (it.price || 0) >= minPrice);
    }

    if (maxPrice !== null && maxPrice >= 0) {
      data = data.filter(it => (it.price || 0) <= maxPrice);
    }

    this.filteredItems = data;
    this.currentPage = 1;
    this.updatePagination();
    this.cdr.detectChanges();
  }

  onSearchChange(): void {
    this.applyFilter();
  }

  onFilterChange(): void {
    this.applyFilter();
  }

  clearFilters(): void {
    this.filterStatus = '';
    this.filterCategory = '';
    this.filterMinPrice = null;
    this.filterMaxPrice = null;
    this.applyFilter();
  }

  updatePagination(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.paginatedItems = this.filteredItems.slice(start, end);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredItems.length / this.pageSize));
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.updatePagination();
  }

  changePageSize(size: number | string): void {
    this.pageSize = Number(size) || this.pageSize;
    this.currentPage = 1;
    this.updatePagination();
  }

  getStatusLabel(status?: string): string {
    return status === 'out-of-stock' ? 'Out of stock' : 'In stock';
  }

  getStatusBadgeClass(status?: string): string {
    return status === 'out-of-stock' ? 'badge bg-danger' : 'badge bg-success';
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  startEdit(item: Item): void {
    this.editMode = true;
    this.editFrm.patchValue({
      id: item.id,
      name: item.name,
      description: item.description || '',
      price: item.price || 0,
      quantity: item.quantity || 0,
      status: item.status || 'in-stock'
    });
  }

  cancelEdit(): void {
    this.editMode = false;
    this.editFrm.reset();
  }

  saveEdit(): void {
    if (this.editFrm.invalid) return;
    const val = this.editFrm.value;
    this.itemService.updateItem(val.id!, {
      name: val.name!,
      description: val.description || '',
      price: val.price || 0,
      quantity: val.quantity || 0,
      status: val.status!
    }).subscribe({
      next: () => { this.editMode = false; this.load(); },
      error: (err) => console.error('Update failed', err)
    });
  }

  deleteItem(id: string): void {
    if (!confirm('Delete this item?')) return;
    this.itemService.deleteItem(id).subscribe({
      next: () => this.load(),
      error: (err) => console.error('Delete failed', err)
    });
  }
}