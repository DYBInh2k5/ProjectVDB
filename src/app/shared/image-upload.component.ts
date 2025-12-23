import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Storage, ref, uploadBytesResumable, getDownloadURL } from '@angular/fire/storage';

@Component({
  selector: 'app-image-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="image-upload">
      <div *ngIf="imageUrl" class="preview mb-2">
        <img [src]="imageUrl" alt="Preview" style="max-width: 200px; max-height: 200px; border-radius: 8px;">
      </div>
      
      <input type="file" 
             #fileInput 
             accept="image/*" 
             (change)="onFileSelected($event)" 
             [disabled]="uploading"
             class="form-control mb-2">
      
      <div *ngIf="uploading" class="progress mb-2">
        <div class="progress-bar" 
             [style.width.%]="uploadProgress" 
             role="progressbar">
          {{ uploadProgress }}%
        </div>
      </div>
      
      <div *ngIf="error" class="alert alert-danger alert-sm">{{ error }}</div>
      <div *ngIf="success" class="alert alert-success alert-sm">Tải lên thành công!</div>
    </div>
  `,
  styles: [`
    .preview img {
      object-fit: cover;
      border: 2px solid #ddd;
    }
    .alert-sm {
      padding: 0.5rem;
      font-size: 0.875rem;
    }
  `]
})
export class ImageUploadComponent {
  @Input() imageUrl: string | null = null;
  @Input() storagePath: string = 'uploads'; // Base path in Storage
  @Output() imageUrlChange = new EventEmitter<string>();
  
  private storage = inject(Storage);
  
  uploading = false;
  uploadProgress = 0;
  error: string | null = null;
  success = false;

  async onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;
    
    const file = input.files[0];
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
      this.error = 'Vui lòng chọn file ảnh';
      return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      this.error = 'Kích thước file tối đa 5MB';
      return;
    }
    
    this.error = null;
    this.success = false;
    this.uploading = true;
    this.uploadProgress = 0;
    
    try {
      const fileName = `${Date.now()}_${file.name}`;
      const storageRef = ref(this.storage, `${this.storagePath}/${fileName}`);
      const uploadTask = uploadBytesResumable(storageRef, file);
      
      uploadTask.on('state_changed',
        (snapshot) => {
          this.uploadProgress = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
        },
        (error) => {
          this.error = error.message || 'Tải lên thất bại';
          this.uploading = false;
        },
        async () => {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          this.imageUrl = url;
          this.imageUrlChange.emit(url);
          this.success = true;
          this.uploading = false;
          setTimeout(() => this.success = false, 3000);
        }
      );
    } catch (e: any) {
      this.error = e?.message || 'Lỗi khi tải lên';
      this.uploading = false;
    }
  }
}
