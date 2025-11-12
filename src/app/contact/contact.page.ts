import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.page.html',
  styleUrls: ['./contact.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class ContactPage implements OnInit {
  formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  constructor(
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    // Load any saved draft from localStorage
    this.loadDraft();
  }

  loadDraft() {
    const draft = localStorage.getItem('contactFormDraft');
    if (draft) {
      this.formData = JSON.parse(draft);
    }
  }

  saveDraft() {
    // Auto-save draft to localStorage
    localStorage.setItem('contactFormDraft', JSON.stringify(this.formData));
  }

  async submitForm() {
    // Save message to localStorage
    const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    
    const newMessage = {
      id: Date.now().toString(),
      ...this.formData,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };

    messages.push(newMessage);
    localStorage.setItem('contactMessages', JSON.stringify(messages));

    // Clear the form
    this.formData = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };

    // Remove draft
    localStorage.removeItem('contactFormDraft');

    // Show success message
    await this.showSuccessAlert();
  }

  async showSuccessAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Message Sent! 🐾',
      message: 'Thank you for contacting us! We\'ll get back to you within 24 hours.',
      buttons: [
        {
          text: 'Great!',
          role: 'confirm'
        }
      ]
    });

    await alert.present();

    // Also show a toast
    const toast = await this.toastCtrl.create({
      message: 'Your message has been received',
      duration: 3000,
      position: 'bottom',
      color: 'success',
      icon: 'checkmark-circle'
    });

    await toast.present();
  }

  // Optional: Auto-save on input changes
  onInputChange() {
    this.saveDraft();
  }
}