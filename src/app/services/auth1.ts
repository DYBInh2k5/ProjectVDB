import { Injectable, afterNextRender, computed, inject, signal } from '@angular/core';
// import { afterNextRender } from '@angular/platform-browser';
import { Auth, authState, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut, User, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Router } from '@angular/router';
// import { Injectable, afterNextRender, computed, inject, signal } from '@angular/core';
// import { Auth, authState, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signOut, User, signInWithEmailAndPassword } from '@angular/fire/auth';
// import { Router } from '@angular/router';



@Injectable({
  providedIn: 'root'
})
// @Injectable({
//   providedIn: 'root'
// })



			
  // export class Auth1 {
//   fauth:Auth = inject(Auth);
//   router = inject(Router);
export class Auth1 {
fauth:Auth = inject(Auth);
router = inject(Router);




  // Khởi tạo user là null
  private userSignal = signal<User | null>(null);
//   private userSignal = signal<User | null>(null);  


  // Public signal để UI dùng
  public currentUser = this.userSignal.asReadonly();
  public isAuthenticated = computed(() => !!this.currentUser());


  
//   // Public signal để UI dùng
//   public currentUser = this.userSignal.asReadonly();
//   public isAuthenticated = computed(() => !!this.currentUser());


  constructor() {
    // Chỉ lắng nghe Auth khi render xong ở phía Client
    afterNextRender(() => {
      authState(this.fauth).subscribe((user) => {
        this.userSignal.set(user);
        console.log('User status changed:', user?.email);
      });
    });
  }
//   constructor() {
//     // QUAN TRỌNG: Chỉ lắng nghe Auth khi render xong ở phía Client
//     // afterNextRender đảm bảo code này KHÔNG chạy trên Server (tránh lỗi window/localStorage)
//     afterNextRender(() => {
//       authState(this.fauth).subscribe((user) => {
//         this.userSignal.set(user);
        
//         // Log để kiểm tra (chỉ hiện ở browser console)
//         console.log('User status changed:', user?.email); 
//       });
//     });



//   async CreateAccount(username: string, password:string) {
//     try {
//       const result = await createUserWithEmailAndPassword(this.fauth, username, password);
//       console.log('Created user', result.user);
//       return result;
//     } catch (error) {
//       console.error('CreateAccount error', error);
//       throw error;
//     }
//   }
  async CreateAccount(username: string, password:string){
    try {
      const result = await createUserWithEmailAndPassword(this.fauth, username, password);
      console.log('Created user', result.user);
      return result;
    } catch (error) {
      console.error('CreateAccount error', error);
      throw error; // rethrow so callers can react and show errors
    }
  }


  async login(username: string, password: string, returnUrl?: string) {
		try {
			const result = await signInWithEmailAndPassword(this.fauth, username, password);
			console.log('Login success', result.user);
      // authState subscription will set the userSignal; navigate after success
      if (returnUrl) {
        this.router.navigateByUrl(returnUrl);
      } else {
        this.router.navigate(['/home']);
      }
			return result;
		} catch (error) {
			console.error('Login error', error);
			throw error;
		}
	}
// 	async login(username: string, password: string) {
// 		try {
// 			const result = await signInWithEmailAndPassword(this.fauth, username, password);
// 			console.log('Login success', result.user);
// 			// authState subscription will set the userSignal; navigate after success
// 			this.router.navigate(['/home']);
// 			return result;
// 		} catch (error) {
// 			console.error('Login error', error);
// 			throw error;
// 		}
// 	}


    async loginWithGoogle(returnUrl?: string) {
    		const provider = new GoogleAuthProvider();
    		try {
        await signInWithPopup(this.fauth, provider).then((result) => {
        const user = result.user;
        console.log(user);
        if (returnUrl) {
          this.router.navigateByUrl(returnUrl);
        } else {
          this.router.navigate(['/home']);
        }
    });
    		} catch (error) {
        		console.error('Login Error:', error);
    		}
  	}
// 		async loginWithGoogle() {
//     		const provider = new GoogleAuthProvider();
//     		try {
//         		await signInWithPopup(this.fauth, provider).then((result) => {
//         		const user = result.user;
//         		console.log(user);
//         		this.router.navigate(['/home']);
//         	});
//     		} catch (error) {
//         		console.error('Login Error:', error);
//     		}
//   	}


  async logout(){
    	await signOut(this.fauth);
    	this.router.navigate(['/register']);
  }		
}

//   async logout(){
//     	await signOut(this.fauth);
//     	this.router.navigate(['/register']);
//   }		
// }



















