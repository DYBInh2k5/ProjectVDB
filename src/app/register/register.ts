import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { mustMatch } from '../helper/mustMatch-validator';
import { Auth1 } from '../services/auth1';
import { Router } from '@angular/router';
import { updateProfile } from '@angular/fire/auth';
import { Firestore, doc, setDoc, Timestamp } from '@angular/fire/firestore';


@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register {
  auth1: Auth1 = inject(Auth1);
  router = inject(Router);
  fb:FormBuilder = inject(FormBuilder);
  firestore = inject(Firestore);

    frmRegister = this.fb.group({
      		displayName: ['', [Validators.required, Validators.minLength(2)]],
      		email: ['', [Validators.required, Validators.email]],
      		phone: ['', [Validators.pattern(/^[0-9+\-\s]{8,20}$/)]],
      		password: ['', [Validators.required, Validators.minLength(6)] ],
      		ConfirmPassword: ['', [Validators.required]],
  	    		acceptTerms: [false, [Validators.requiredTrue]],
      // Extra profile fields (mostly optional)
      firstName: [''],
      lastName: [''],
      username: ['', [Validators.minLength(3)]],
      dateOfBirth: [''], // yyyy-MM-dd
      gender: [''],
      avatarUrl: [''],
      company: [''],
      jobTitle: [''],
      website: ['', []],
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
      darkMode: [false],
      role: ['user']
    		},{validators: mustMatch('password','ConfirmPassword')});
  
  		get f() { return this.frmRegister.controls; }
		get password(){
    			return this.frmRegister.value.password || ''
    }
  		get email(){
    			return this.frmRegister.value.email || ''
  		}
  		get displayName(){
  			return this.frmRegister.value.displayName || ''
  		}
  		get phone(){
  			return this.frmRegister.value.phone || ''
  		}
    isSubmitting = false;
    errorMessage: string | null = null;

    async createUser(){
      this.errorMessage = null;
      if (this.frmRegister.invalid) {
        this.errorMessage = 'Please fix validation errors.';
        return;
      }
      this.isSubmitting = true;
      try {
        const result = await this.auth1.CreateAccount(this.email, this.password);
        // Update Firebase Auth profile with displayName
        if (result?.user) {
          await updateProfile(result.user, { displayName: this.displayName });
          // Persist user profile in Firestore under users/{uid}
          const userDoc = doc(this.firestore, 'users', result.user.uid);
          const dobStr = this.frmRegister.value.dateOfBirth as string | null;
          const dob = dobStr ? new Date(dobStr) : null;
          await setDoc(userDoc, {
            uid: result.user.uid,
            email: this.email,
            displayName: this.displayName,
            phone: this.phone || null,
            firstName: this.frmRegister.value.firstName || null,
            lastName: this.frmRegister.value.lastName || null,
            username: this.frmRegister.value.username || null,
            dateOfBirth: dob ? Timestamp.fromDate(dob) : null,
            gender: this.frmRegister.value.gender || null,
            avatarUrl: this.frmRegister.value.avatarUrl || null,
            company: this.frmRegister.value.company || null,
            jobTitle: this.frmRegister.value.jobTitle || null,
            website: this.frmRegister.value.website || null,
            bio: this.frmRegister.value.bio || null,
            address: {
              address1: this.frmRegister.value.address1 || null,
              address2: this.frmRegister.value.address2 || null,
              city: this.frmRegister.value.city || null,
              state: this.frmRegister.value.state || null,
              postalCode: this.frmRegister.value.postalCode || null,
              country: this.frmRegister.value.country || null,
            },
            preferences: {
              language: this.frmRegister.value.language || null,
              timezone: this.frmRegister.value.timezone || null,
              newsletter: !!this.frmRegister.value.newsletter,
              marketingConsent: !!this.frmRegister.value.marketingConsent,
              darkMode: !!this.frmRegister.value.darkMode,
            },
            role: this.frmRegister.value.role || 'user',
            createdAt: Timestamp.now()
          }, { merge: true });
        }
        this.router.navigate(['/login']);
      } catch (err:any) {
        console.error('Register failed', err);
        this.errorMessage = err?.message || 'Registration failed. Please try again.';
      } finally {
        this.isSubmitting = false;
      }
    }
}
