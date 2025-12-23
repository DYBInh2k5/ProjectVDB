import { Component, inject, OnInit } from '@angular/core';
import { ItemService } from '../services/item';
import { ItemRefreshService } from '../services/item-refresh.service';
import { Observable } from 'rxjs';
import { Item } from '../models/item';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';



@Component({
    selector: 'app-insert-item',
    imports: [ReactiveFormsModule, FormsModule, CommonModule],
    templateUrl: './insert-item.html',
    styleUrls: ['./insert-item.css']
})
export class InsertItem {
    frmInsert = new FormGroup({
        id: new FormControl('', { validators: [Validators.required, Validators.minLength(4)] }),
        name: new FormControl('', { validators: Validators.required }),
        description: new FormControl(''),
        price: new FormControl(0, { validators: Validators.min(0) }),
        quantity: new FormControl(0, { validators: Validators.min(0) }),
        status: new FormControl('in-stock')
    });

    itemSrv = inject(ItemService);
    refreshService = inject(ItemRefreshService);
    router = inject(Router);
    successMessage: string | null = null;
    errorMessage: string | null = null;

        constructor() {}

    SubmitInsert() {
        this.successMessage = null;
        this.errorMessage = null;

        if (this.frmInsert.valid) {
            console.log('Insert item:', this.frmInsert.value);
            const item: Item = {
                id: this.frmInsert.value.id ?? '',
                name: this.frmInsert.value.name ?? '',
                description: this.frmInsert.value.description ?? '',
                price: this.frmInsert.value.price ?? 0,
                quantity: this.frmInsert.value.quantity ?? 0,
                status: this.frmInsert.value.status ?? 'in-stock'
            } as Item;

            this.itemSrv.insertItem(item).subscribe({
                next: (data) => {
                    console.log('Insert successful', data);
                    this.successMessage = 'Item inserted successfully.';
                    this.frmInsert.reset({ status: 'in-stock' });
                    this.refreshService.triggerRefresh(); // Trigger list refresh
                    // Điều hướng về trang items sau khi thêm thành công
                    this.router.navigate(['/items']);
                },
                error: (err) => {
                    console.error('Insert failed', err);
                    this.errorMessage = 'Failed to insert item. Please try again.';
                }
            });
        } else {
            console.log('Form is invalid');
            this.errorMessage = 'Please fix validation errors.';
        }
    }
        
        }



