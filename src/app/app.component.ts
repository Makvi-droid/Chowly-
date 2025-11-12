import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {
  fullName: string = 'Guest User';
  email: string = 'guest@example.com';
  phoneNumber: string = '';
  address: string = '';
  profilePicture: string = '';
  isLoggedIn: boolean = false;

  constructor(
    private router: Router,
    private menuCtrl: MenuController,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.loadUserData();
    
    // Listen for storage changes to update sidebar in real-time
    window.addEventListener('storage', () => {
      this.loadUserData();
    });

    // Also check on route changes
    this.router.events.subscribe(() => {
      this.loadUserData();
    });
  }

  loadUserData() {
    // Check if user is logged in
    const currentUserStr = localStorage.getItem('currentUser');
    
    if (currentUserStr) {
      const currentUser = JSON.parse(currentUserStr);
      this.isLoggedIn = currentUser.isLoggedIn || false;
      
      if (this.isLoggedIn) {
        // Load user profile data
        const userProfileStr = localStorage.getItem('userProfile');
        
        if (userProfileStr) {
          const userProfile = JSON.parse(userProfileStr);
          this.fullName = userProfile.fullName || 'User';
          this.email = userProfile.email || '';
          this.phoneNumber = userProfile.phoneNumber || '';
          this.profilePicture = userProfile.profilePicture || '';
          
          // Build address string
          const addressParts = [
            userProfile.streetAddress,
            userProfile.city,
            userProfile.stateProvince,
            userProfile.postalCode,
            userProfile.country
          ].filter(part => part && part.trim() !== '');
          
          this.address = addressParts.length > 0 ? addressParts.join(', ') : 'No address provided';
        }
      } else {
        this.resetUserData();
      }
    } else {
      this.resetUserData();
    }
  }

  resetUserData() {
    this.fullName = 'Guest User';
    this.email = 'guest@example.com';
    this.phoneNumber = '';
    this.address = '';
    this.profilePicture = '';
    this.isLoggedIn = false;
  }

  async logout() {
    const alert = await this.alertCtrl.create({
      header: 'Sign Out',
      message: 'Are you sure you want to sign out?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: 'Sign Out',
          role: 'confirm',
          handler: () => {
            localStorage.removeItem('currentUser');
            this.resetUserData();
            this.menuCtrl.close('main-menu');
            this.router.navigate(['/login']);
          }
        }
      ]
    });

    await alert.present();
  }

  closeMenu() {
    this.menuCtrl.close('main-menu');
  }
}