import { Component, Input } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order-confirmation-modal',
  standalone: true,
  imports: [IonicModule, CommonModule],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Confirm Your Order</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="dismiss()">
            <ion-icon slot="icon-only" name="close"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="confirmation-container">
        <!-- Delivery Address -->
        <div class="info-section">
          <h3>
            <ion-icon name="location"></ion-icon>
            Delivery Address
          </h3>
          <div class="info-content">
            <p class="name">{{ order.customerInfo.fullName }}</p>
            <p class="address">
              {{ order.customerInfo.streetAddress }}<br />
              {{ order.customerInfo.city }}, {{ order.customerInfo.stateProvince }} 
              {{ order.customerInfo.postalCode }}
            </p>
            <p class="phone">
              <ion-icon name="call"></ion-icon>
              {{ order.customerInfo.phoneNumber }}
            </p>
          </div>
        </div>

        <!-- Order Items -->
        <div class="info-section">
          <h3>
            <ion-icon name="basket"></ion-icon>
            Order Items ({{ order.items.length }})
          </h3>
          <div class="items-list">
            <div *ngFor="let item of order.items" class="item-row">
              <div class="item-info">
                <span class="item-name">{{ item.name }}</span>
                <span class="item-qty">x{{ item.quantity }}</span>
              </div>
              <span class="item-price">₱{{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <!-- Order Notes -->
        <div class="info-section" *ngIf="order.orderNotes">
          <h3>
            <ion-icon name="document-text"></ion-icon>
            Order Notes
          </h3>
          <div class="info-content">
            <p class="notes">{{ order.orderNotes }}</p>
          </div>
        </div>

        <!-- Payment Method -->
        <div class="info-section">
          <h3>
            <ion-icon name="wallet"></ion-icon>
            Payment Method
          </h3>
          <div class="info-content">
            <p class="payment-method">{{ order.paymentMethod }}</p>
          </div>
        </div>

        <!-- Order Summary -->
        <div class="info-section summary-section">
          <h3>
            <ion-icon name="calculator"></ion-icon>
            Order Summary
          </h3>
          <div class="summary-rows">
            <div class="summary-row">
              <span>Subtotal</span>
              <span>₱{{ order.subtotal.toFixed(2) }}</span>
            </div>
            <div class="summary-row">
              <span>Delivery Fee</span>
              <span [class.free-text]="order.deliveryFee === 0">
                {{ order.deliveryFee > 0 ? '₱' + order.deliveryFee.toFixed(2) : 'FREE' }}
              </span>
            </div>
            <div class="summary-divider"></div>
            <div class="summary-row total-row">
              <span>Total Amount</span>
              <span class="total">₱{{ order.total.toFixed(2) }}</span>
            </div>
          </div>
        </div>
      </div>
    </ion-content>

    <ion-footer>
      <ion-toolbar>
        <div class="footer-buttons">
          <ion-button expand="block" fill="clear" (click)="dismiss()">
            Cancel
          </ion-button>
          <ion-button expand="block" (click)="confirm()">
            <ion-icon slot="start" name="checkmark-circle"></ion-icon>
            Place Order
          </ion-button>
        </div>
      </ion-toolbar>
    </ion-footer>
  `,
  styles: [`
    .confirmation-container {
      max-width: 600px;
      margin: 0 auto;
    }

    .info-section {
      margin-bottom: 24px;
      padding-bottom: 20px;
      border-bottom: 1px solid var(--ion-color-light);
    }

    .info-section:last-child {
      border-bottom: none;
    }

    .info-section h3 {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--ion-color-primary);
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 12px;
    }

    .info-section h3 ion-icon {
      font-size: 20px;
    }

    .info-content {
      padding-left: 28px;
    }

    .name {
      font-weight: 600;
      font-size: 16px;
      margin-bottom: 8px;
    }

    .address {
      color: var(--ion-color-medium);
      line-height: 1.5;
      margin-bottom: 8px;
    }

    .phone {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--ion-color-medium);
    }

    .items-list {
      padding-left: 28px;
    }

    .item-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid var(--ion-color-light-shade);
    }

    .item-row:last-child {
      border-bottom: none;
    }

    .item-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .item-name {
      font-weight: 500;
    }

    .item-qty {
      font-size: 13px;
      color: var(--ion-color-medium);
    }

    .item-price {
      font-weight: 600;
      color: var(--ion-color-primary);
    }

    .notes {
      color: var(--ion-color-medium);
      font-style: italic;
      line-height: 1.5;
    }

    .payment-method {
      font-weight: 600;
      color: var(--ion-color-dark);
    }

    .summary-section {
      background: var(--ion-color-light);
      padding: 16px;
      border-radius: 12px;
      border: none;
    }

    .summary-rows {
      padding-left: 28px;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      font-size: 15px;
    }

    .summary-divider {
      height: 1px;
      background: var(--ion-color-medium);
      margin: 12px 0;
    }

    .total-row {
      font-weight: 600;
      font-size: 18px;
      padding-top: 12px;
    }

    .total {
      color: var(--ion-color-primary);
      font-size: 20px;
    }

    .free-text {
      color: var(--ion-color-success);
      font-weight: 600;
    }

    .footer-buttons {
      display: flex;
      gap: 12px;
      padding: 12px;
    }

    .footer-buttons ion-button {
      flex: 1;
    }
  `]
})
export class OrderConfirmationModal {
  @Input() order: any;

  constructor(private modalCtrl: ModalController) {}

  dismiss() {
    this.modalCtrl.dismiss({ confirmed: false });
  }

  confirm() {
    this.modalCtrl.dismiss({ confirmed: true });
  }
}