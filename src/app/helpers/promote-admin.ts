// Helper script to promote a user to admin
// Run this in browser console after logging in

import { getFirestore, doc, updateDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

export async function promoteToAdmin() {
  const auth = getAuth();
  const db = getFirestore();
  
  const user = auth.currentUser;
  if (!user) {
    console.error('No user logged in');
    return;
  }

  try {
    const userDoc = doc(db, 'users', user.uid);
    await updateDoc(userDoc, { role: 'admin' });
    console.log('✅ User promoted to admin successfully!');
    console.log('Please logout and login again to see admin features');
    alert('Bạn đã được promote thành admin! Vui lòng đăng xuất và đăng nhập lại.');
  } catch (e) {
    console.error('Failed to promote user:', e);
  }
}

// Call this function to promote current user
// promoteToAdmin();
