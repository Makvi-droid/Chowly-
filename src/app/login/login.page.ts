import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
})
export class LoginPage {
  email: string = '';
  password: string = '';

  constructor(
    private router: Router,
    private alertController: AlertController
  ) {} 

  async login() {
    // Validate inputs
    if (!this.email || !this.password) {
      this.showAlert('Error', 'Please enter email and password');
      return;
    }

    // Get registered users from localStorage
    const registeredUsersStr = localStorage.getItem('registeredUsers');
    
    if (!registeredUsersStr) {
      this.showAlert('Error', 'No account found. Please sign up first.');
      return;
    }

    const registeredUsers = JSON.parse(registeredUsersStr);
    
    // Find user with matching email
    const user = registeredUsers.find((u: any) => u.email === this.email);
    
    if (!user) {
      this.showAlert('Error', 'Account not found. Please check your email or sign up.');
      return;
    }

    // Check password
    if (user.password !== this.password) {
      this.showAlert('Error', 'Incorrect password. Please try again.');
      return;
    }

    // Login successful - save current user session
    localStorage.setItem('currentUser', JSON.stringify({
      email: user.email,
      isLoggedIn: true
    }));

    // Also update the userProfile with the logged-in user's data
    localStorage.setItem('userProfile', JSON.stringify({
      fullName: user.fullName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      streetAddress: user.streetAddress || '',
      city: user.city || '',
      stateProvince: user.stateProvince || '',
      postalCode: user.postalCode || '',
      country: user.country || '',
      profilePicture: user.profilePicture || ''
    }));

    console.log('Login successful');
    this.showAlert('Success', 'Welcome back, ' + user.fullName + '!');
    this.router.navigate(['/home']); 
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header: header,
      message: message,
      buttons: ['OK']
    });
    await alert.present();
  }
}