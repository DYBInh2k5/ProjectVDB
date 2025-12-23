import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth1 } from '../services/auth1';
import { Auth, updateProfile } from '@angular/fire/auth';
import { Firestore, doc, getDoc, setDoc, Timestamp } from '@angular/fire/firestore';
import { ImageUploadComponent } from '../shared/image-upload.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ImageUploadComponent],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent {
  private fb = inject(FormBuilder);
  private authSvc = inject(Auth1);
  private ngAuth = inject(Auth);
  private db = inject(Firestore);

  loading = true;
  saving = false;
  error: string | null = null;
  success: string | null = null;

  frm = this.fb.group({
    displayName: ['', [Validators.required, Validators.minLength(2)]],
    email: [{ value: '', disabled: true }],
    phone: [''],
    avatarUrl: [''],
    bio: [''],
    address1: [''],
    address2: [''],
    city: [''],
    state: [''],
    postalCode: [''],
    country: [''],
    language: [''],
    timezone: [''],
    newsletter: [false],
    marketingConsent: [false],
    darkMode: [false]
  });

  uid: string | null = null;

  constructor() {
    this.init();
  }

  private async init() {
    try {
      this.loading = true;
      // Get current user
      const u = this.authSvc.currentUser();
      const user = u ?? this.ngAuth.currentUser;
      const awaited = user instanceof Promise ? await user : user;
      if (!awaited) {
        this.error = 'Chưa đăng nhập.';
        return;
      }
      this.uid = awaited.uid;
      this.frm.patchValue({
        displayName: awaited.displayName || '',
        email: awaited.email || ''
      });
      // Load Firestore profile doc
      const ref = doc(this.db, 'users', awaited.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const d: any = snap.data();
        this.frm.patchValue({
          phone: d.phone || '',
          avatarUrl: d.avatarUrl || '',
          bio: d.bio || '',
          address1: d.address?.address1 || '',
          address2: d.address?.address2 || '',
          city: d.address?.city || '',
          state: d.address?.state || '',
          postalCode: d.address?.postalCode || '',
          country: d.address?.country || '',
          language: d.preferences?.language || '',
          timezone: d.preferences?.timezone || '',
          newsletter: !!d.preferences?.newsletter,
          marketingConsent: !!d.preferences?.marketingConsent,
          darkMode: !!d.preferences?.darkMode
        });
      }
    } catch (e: any) {
      this.error = e?.message || 'Không thể tải hồ sơ.';
    } finally {
      this.loading = false;
    }
  }

  async save() {
    if (!this.uid) return;
    this.error = null;
    this.success = null;
    if (this.frm.invalid) {
      this.error = 'Vui lòng kiểm tra các trường bắt buộc.';
      return;
    }
    this.saving = true;
    try {
      const val = this.frm.getRawValue();
      // Update Firebase Auth profile (displayName, photoURL)
      const cu = await this.ngAuth.currentUser;
      if (cu) {
        await updateProfile(cu, {
          displayName: val.displayName || undefined,
          photoURL: val.avatarUrl || undefined
        });
      }
      // Update Firestore user doc
      const ref = doc(this.db, 'users', this.uid);
      await setDoc(ref, {
        displayName: val.displayName || null,
        phone: val.phone || null,
        avatarUrl: val.avatarUrl || null,
        bio: val.bio || null,
        address: {
          address1: val.address1 || null,
          address2: val.address2 || null,
          city: val.city || null,
          state: val.state || null,
          postalCode: val.postalCode || null,
          country: val.country || null
        },
        preferences: {
          language: val.language || null,
          timezone: val.timezone || null,
          newsletter: !!val.newsletter,
          marketingConsent: !!val.marketingConsent,
          darkMode: !!val.darkMode
        },
        updatedAt: Timestamp.now()
      }, { merge: true });
      this.success = 'Đã lưu hồ sơ thành công!';
    } catch (e: any) {
      this.error = e?.message || 'Lưu hồ sơ thất bại.';
    } finally {
      this.saving = false;
    }
  }

  reset() {
    this.init();
  }
}
