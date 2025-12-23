import { Injectable, inject, signal } from '@angular/core';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';
import { Auth } from '@angular/fire/auth';

export type UserRole = 'admin' | 'user';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private db = inject(Firestore);
  private auth = inject(Auth);
  
  private roleSignal = signal<UserRole>('user');
  public currentRole = this.roleSignal.asReadonly();

  async loadUserRole(): Promise<UserRole> {
    const user = this.auth.currentUser;
    if (!user) {
      this.roleSignal.set('user');
      return 'user';
    }

    try {
      const userDoc = doc(this.db, 'users', user.uid);
      const snap = await getDoc(userDoc);
      if (snap.exists()) {
        const role = (snap.data()['role'] || 'user') as UserRole;
        this.roleSignal.set(role);
        return role;
      }
    } catch (e) {
      console.error('Failed to load user role:', e);
    }

    this.roleSignal.set('user');
    return 'user';
  }

  isAdmin(): boolean {
    return this.currentRole() === 'admin';
  }
}
