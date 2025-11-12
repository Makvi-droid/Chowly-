import { Component, OnInit, ViewChild, ElementRef, } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true, 
  imports: [CommonModule, FormsModule, IonicModule], 
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;

  cartCount: number = 0;
  isEditing: boolean = false;

  // Personal Information
  fullName: string = '';
  email: string = '';
  phoneNumber: string = '';
  profilePicture: string = '';

  // Address Information
  streetAddress: string = '';
  city: string = '';
  stateProvince: string = '';
  postalCode: string = '';
  country: string = '';

  // Password fields
  currentPassword: string = '';
  newPassword: string = '';
  confirmNewPassword: string = '';

  // Backup for cancel
  private originalData: any = {};
  
  // Track if navigated from cart
  private navigatedFromCart: boolean = false;

  constructor(
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) {
    // Check if navigated from cart
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state?.['returnTo'] === '/cart') {
      this.navigatedFromCart = true;
    }
  }

  ngOnInit() {
    this.checkLoginStatus();
    this.loadUserData();
    
    // Check if navigated from cart via sessionStorage
    const fromCart = sessionStorage.getItem('navigatedFromCart');
    if (fromCart === 'true') {
      this.navigatedFromCart = true;
      this.isEditing = true; // Auto-enable editing mode
      this.backupData();
    }
  }

  checkLoginStatus() {
    // Check if user is logged in
    const currentUserStr = localStorage.getItem('currentUser');
    
    if (!currentUserStr) {
      // Not logged in, redirect to login
      this.router.navigate(['/login']);
      return;
    }

    const currentUser = JSON.parse(currentUserStr);
    
    if (!currentUser.isLoggedIn) {
      this.router.navigate(['/login']);
    }
  }

  loadUserData() {
    // Load user data from localStorage
    const savedData = localStorage.getItem('userProfile');
    if (savedData) {
      const userData = JSON.parse(savedData);
      this.fullName = userData.fullName || '';
      this.email = userData.email || '';
      this.phoneNumber = userData.phoneNumber || '';
      this.streetAddress = userData.streetAddress || '';
      this.city = userData.city || '';
      this.stateProvince = userData.stateProvince || '';
      this.postalCode = userData.postalCode || '';
      this.country = userData.country || '';
      this.profilePicture = userData.profilePicture || '';
    }
  }

  toggleEdit() {
    this.isEditing = true;
    this.backupData();
  }

  backupData() {
    this.originalData = {
      fullName: this.fullName,
      email: this.email,
      phoneNumber: this.phoneNumber,
      streetAddress: this.streetAddress,
      city: this.city,
      stateProvince: this.stateProvince,
      postalCode: this.postalCode,
      country: this.country,
      profilePicture: this.profilePicture
    };
  }

  cancelEdit() {
    this.isEditing = false;
    // Restore original data
    Object.assign(this, this.originalData);
    this.currentPassword = '';
    this.newPassword = '';
    this.confirmNewPassword = '';
    
    // If came from cart, return to cart
    if (this.navigatedFromCart) {
      this.returnToCart();
    }
  }

  async saveProfile() {
    // Validate required fields
    if (!this.fullName || !this.email || !this.phoneNumber) {
      this.showToast('Please fill in all required fields', 'warning');
      return;
    }

    // Validate email format
    if (!this.validateEmail(this.email)) {
      this.showToast('Please enter a valid email address', 'warning');
      return;
    }

    // Get current user
    const currentUserStr = localStorage.getItem('currentUser');
    if (!currentUserStr) {
      this.showToast('Session expired. Please login again.', 'danger');
      this.router.navigate(['/login']);
      return;
    }
    const currentUser = JSON.parse(currentUserStr);

    // Validate password change if user entered passwords
    if (this.newPassword || this.confirmNewPassword || this.currentPassword) {
      // Get user's actual password from registeredUsers
      const registeredUsersStr = localStorage.getItem('registeredUsers');
      if (!registeredUsersStr) {
        this.showToast('Error accessing user data', 'danger');
        return;
      }
      
      const registeredUsers = JSON.parse(registeredUsersStr);
      const userIndex = registeredUsers.findIndex((u: any) => u.email === currentUser.email);
      
      if (userIndex === -1) {
        this.showToast('User not found', 'danger');
        return;
      }

      // Verify current password
      if (registeredUsers[userIndex].password !== this.currentPassword) {
        this.showToast('Current password is incorrect', 'danger');
        return;
      }

      if (this.newPassword !== this.confirmNewPassword) {
        this.showToast('New passwords do not match', 'danger');
        return;
      }

      if (this.newPassword.length < 6) {
        this.showToast('Password must be at least 6 characters', 'danger');
        return;
      }

      // Update password in registeredUsers
      registeredUsers[userIndex].password = this.newPassword;
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      this.showToast('Password updated successfully!', 'success');
    }

    // Save profile data
    const profileData = {
      fullName: this.fullName,
      email: this.email,
      phoneNumber: this.phoneNumber,
      streetAddress: this.streetAddress,
      city: this.city,
      stateProvince: this.stateProvince,
      postalCode: this.postalCode,
      country: this.country,
      profilePicture: this.profilePicture
    };

    // Update userProfile in localStorage
    localStorage.setItem('userProfile', JSON.stringify(profileData));

    // Also update in registeredUsers array
    const registeredUsersStr = localStorage.getItem('registeredUsers');
    if (registeredUsersStr) {
      const registeredUsers = JSON.parse(registeredUsersStr);
      const userIndex = registeredUsers.findIndex((u: any) => u.email === currentUser.email);
      
      if (userIndex !== -1) {
        registeredUsers[userIndex] = {
          ...registeredUsers[userIndex],
          ...profileData
        };
        localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
      }
    }

    console.log('Saving profile:', profileData);

    this.isEditing = false;
    this.currentPassword = '';
    this.newPassword = '';
    this.confirmNewPassword = '';
    
    this.showToast('Profile updated successfully!', 'success');
    
    // If came from cart, return to cart after a short delay
    if (this.navigatedFromCart) {
      setTimeout(() => {
        this.returnToCart();
      }, 1000);
    }
  }

  returnToCart() {
    // Set flag that we're returning from profile
    sessionStorage.setItem('returnFromProfile', 'true');
    sessionStorage.removeItem('navigatedFromCart');
    
    // Navigate back to cart
    this.router.navigate(['/cart']);
  }

  validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        this.showToast('Image size should be less than 5MB', 'warning');
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        this.showToast('Please select a valid image file', 'warning');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profilePicture = e.target.result;
        this.showToast('Profile picture updated', 'success');
      };
      reader.readAsDataURL(file);
    }
  }

  async logout() {
    const alert = await this.alertController.create({
      header: 'Logout',
      message: 'Are you sure you want to logout?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Logout',
          handler: () => {
            // Get current user before clearing
            const currentUserStr = localStorage.getItem('currentUser');
            
            if (currentUserStr) {
              const currentUser = JSON.parse(currentUserStr);
              const userCartKey = `cart_${currentUser.email}`;
              const userFavKey = `favorites_${currentUser.email}`;
              
              // OPTION 1: Keep cart/favorites for when they log back in
              // (do nothing - data persists per user)
              
              // OPTION 2: Clear cart/favorites on logout
              // localStorage.removeItem(userCartKey);
              // localStorage.removeItem(userFavKey);
            }
            
            // Clear current user session
            localStorage.removeItem('currentUser');
            
            // Clear navigation flags
            sessionStorage.removeItem('navigatedFromCart');
            sessionStorage.removeItem('returnFromProfile');
            sessionStorage.removeItem('showPaymentSection');
            
            this.showToast('Logged out successfully', 'success');
            this.router.navigate(['/login']);
          }
        }
      ]
    });

    await alert.present();
  }

  async showToast(message: string, color: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      color: color,
      position: 'top'
    });
    toast.present();
  }
}