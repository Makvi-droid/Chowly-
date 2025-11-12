import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true, 
  imports: [CommonModule, FormsModule, IonicModule, RouterModule], 
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
})
export class SignupPage {
  fullName: string = '';
  email: string = '';
  phoneNumber: string = '';
  password: string = '';
  confirmPassword: string = '';
  acceptTerms: boolean = false;

  constructor(
    private router: Router,
    private alertController: AlertController
  ) {}

  async signup() {
    // Validation
    if (!this.fullName || !this.email || !this.phoneNumber || !this.password || !this.confirmPassword) {
      this.showAlert('Error', 'Please fill in all fields');
      return;
    }

    if (!this.validateEmail(this.email)) {
      this.showAlert('Error', 'Please enter a valid email address');
      return;
    }

    if (this.password.length < 6) {
      this.showAlert('Error', 'Password must be at least 6 characters long');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.showAlert('Error', 'Passwords do not match');
      return;
    }

    if (!this.acceptTerms) {
      this.showAlert('Error', 'Please accept the Terms & Conditions');
      return;
    }

    // Check if email already exists
    const registeredUsersStr = localStorage.getItem('registeredUsers');
    let registeredUsers = registeredUsersStr ? JSON.parse(registeredUsersStr) : [];
    
    const emailExists = registeredUsers.some((user: any) => user.email === this.email);
    
    if (emailExists) {
      this.showAlert('Error', 'An account with this email already exists. Please login.');
      return;
    }

    // Create new user object
    const newUser = {
      fullName: this.fullName,
      email: this.email,
      phoneNumber: this.phoneNumber,
      password: this.password,
      streetAddress: '',
      city: '',
      stateProvince: '',
      postalCode: '',
      country: '',
      profilePicture: '',
      createdAt: new Date().toISOString()
    };

    // Add to registered users array
    registeredUsers.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));

    // Set as current user
    localStorage.setItem('currentUser', JSON.stringify({
      email: newUser.email,
      isLoggedIn: true
    }));

    // Set user profile
    localStorage.setItem('userProfile', JSON.stringify({
      fullName: newUser.fullName,
      email: newUser.email,
      phoneNumber: newUser.phoneNumber,
      streetAddress: newUser.streetAddress,
      city: newUser.city,
      stateProvince: newUser.stateProvince,
      postalCode: newUser.postalCode,
      country: newUser.country,
      profilePicture: newUser.profilePicture
    }));

    console.log('Account created:', {
      fullName: this.fullName,
      email: this.email,
      phoneNumber: this.phoneNumber
    });

    await this.showAlert('Success', 'Account created successfully! Welcome to Chowly!');
    this.router.navigate(['/home']);
  }

  validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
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