import { Component, Input } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-receipt-modal',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>
          <ion-icon name="receipt-outline"></ion-icon>
          Order Receipt
        </ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="dismiss()">
            <ion-icon name="close"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="receipt-content">
      <div class="receipt-container">
        <!-- Header -->
        <div class="receipt-header">
          <h1>ORDER RECEIPT</h1>
          <div class="receipt-divider"></div>
        </div>

        <!-- Order Info -->
        <div class="receipt-section">
          <div class="info-row">
            <span class="label">Order ID:</span>
            <span class="value">{{ order.orderId }}</span>
          </div>
          <div class="info-row">
            <span class="label">Date:</span>
            <span class="value">{{ formatDate(order.date) }}</span>
          </div>
          <div class="info-row">
            <span class="label">Status:</span>
            <ion-chip [color]="getStatusColor(order.status)" class="status-chip-small">
              {{ order.status }}
            </ion-chip>
          </div>
        </div>

        <div class="receipt-divider"></div>

        <!-- Customer Info -->
        <div class="receipt-section">
          <h3>Customer Information</h3>
          <div class="info-row">
            <span class="label">Name:</span>
            <span class="value">{{ order.customerInfo.fullName }}</span>
          </div>
          <div class="info-row">
            <span class="label">Phone:</span>
            <span class="value">{{ order.customerInfo.phoneNumber }}</span>
          </div>
          <div class="info-row">
            <span class="label">Address:</span>
            <span class="value address-text">
              {{ order.customerInfo.streetAddress }}<br>
              {{ order.customerInfo.city }}, {{ order.customerInfo.stateProvince }} {{ order.customerInfo.postalCode }}
            </span>
          </div>
        </div>

        <div class="receipt-divider"></div>

        <!-- Order Items -->
        <div class="receipt-section">
          <h3>Order Items</h3>
          <div class="items-table">
            <div class="table-header">
              <span class="item-name-col">Item</span>
              <span class="item-qty-col">Qty</span>
              <span class="item-price-col">Price</span>
              <span class="item-total-col">Total</span>
            </div>
            <div *ngFor="let item of order.items" class="table-row">
              <div class="item-with-image">
                <img [src]="item.image" [alt]="item.name" class="item-thumbnail">
                <span class="item-name-col">{{ item.name }}</span>
              </div>
              <span class="item-qty-col">{{ item.quantity }}</span>
              <span class="item-price-col">₱{{ item.price.toFixed(2) }}</span>
              <span class="item-total-col">₱{{ (item.price * item.quantity).toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <div class="receipt-divider"></div>

        <!-- Totals -->
        <div class="receipt-section">
          <div class="totals-section">
            <div class="total-row">
              <span class="label">Subtotal:</span>
              <span class="value">₱{{ order.subtotal.toFixed(2) }}</span>
            </div>
            <div class="total-row">
              <span class="label">Delivery Fee:</span>
              <span class="value">₱{{ order.deliveryFee.toFixed(2) }}</span>
            </div>
            <div class="receipt-divider-thin"></div>
            <div class="total-row grand-total">
              <span class="label">TOTAL:</span>
              <span class="value">₱{{ order.total.toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <div class="receipt-divider"></div>

        <!-- Payment Info -->
        <div class="receipt-section">
          <div class="info-row">
            <span class="label">Payment Method:</span>
            <span class="value">{{ order.paymentMethod }}</span>
          </div>
          <div *ngIf="order.orderNotes" class="info-row">
            <span class="label">Order Notes:</span>
            <span class="value">{{ order.orderNotes }}</span>
          </div>
        </div>

        <div class="receipt-divider"></div>

        <!-- Footer -->
        <div class="receipt-footer">
          <p>Thank you for your order!</p>
          <p class="small-text">This is a digital receipt</p>
        </div>
      </div>
    </ion-content>

    
  `,
  styles: [`
    ion-header {
      ion-toolbar {
        --background: linear-gradient(135deg, var(--ion-color-primary) 0%, var(--ion-color-secondary) 100%);
        --color: white;
      }

      ion-title {
        display: flex;
        align-items: center;
        gap: 8px;

        ion-icon {
          font-size: 24px;
        }
      }
    }

    .receipt-content {
      --background: #f5f7fa;
    }

    .receipt-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background: white;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    }

    .receipt-header {
      text-align: center;
      margin-bottom: 24px;

      h1 {
        margin: 0 0 16px;
        font-size: 28px;
        font-weight: bold;
        color: var(--ion-color-primary);
      }
    }

    .receipt-divider {
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--ion-color-medium), transparent);
      margin: 20px 0;
    }

    .receipt-divider-thin {
      height: 1px;
      background: var(--ion-color-light);
      margin: 12px 0;
    }

    .receipt-section {
      margin-bottom: 16px;

      h3 {
        margin: 0 0 16px;
        font-size: 16px;
        font-weight: 600;
        color: var(--ion-color-dark);
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .info-row {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding: 10px 0;
        gap: 16px;

        .label {
          font-weight: 600;
          color: var(--ion-color-medium);
          min-width: 120px;
        }

        .value {
          text-align: right;
          color: var(--ion-color-dark);
          flex: 1;

          &.address-text {
            line-height: 1.6;
          }
        }
      }
    }

    .status-chip-small {
      height: 24px;
      font-size: 12px;
      font-weight: 600;
    }

    .items-table {
      .table-header {
        display: grid;
        grid-template-columns: 2fr 60px 80px 90px;
        gap: 8px;
        padding: 12px 8px;
        background: var(--ion-color-light);
        border-radius: 8px;
        font-weight: 600;
        font-size: 12px;
        color: var(--ion-color-medium);
        text-transform: uppercase;
        margin-bottom: 8px;
      }

      .table-row {
        display: grid;
        grid-template-columns: 2fr 60px 80px 90px;
        gap: 8px;
        padding: 12px 8px;
        border-bottom: 1px solid var(--ion-color-light);
        align-items: center;

        &:last-child {
          border-bottom: none;
        }

        .item-with-image {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .item-thumbnail {
          width: 40px;
          height: 40px;
          object-fit: cover;
          border-radius: 6px;
          flex-shrink: 0;
        }
      }

      .item-name-col {
        text-align: left;
      }

      .item-qty-col {
        text-align: center;
      }

      .item-price-col,
      .item-total-col {
        text-align: right;
        font-weight: 500;
      }
    }

    .totals-section {
      .total-row {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
        font-size: 15px;

        &.grand-total {
          font-size: 20px;
          font-weight: bold;
          color: var(--ion-color-success);
          padding: 16px 0 0;
        }
      }
    }

    .receipt-footer {
      text-align: center;
      padding: 20px 0;

      p {
        margin: 8px 0;
        color: var(--ion-color-dark);

        &.small-text {
          font-size: 12px;
          color: var(--ion-color-medium);
        }
      }
    }

    ion-footer {
      ion-toolbar {
        --padding-start: 16px;
        --padding-end: 16px;
        padding: 8px 0;
      }

      .print-btn {
        margin: 0;
        --background: linear-gradient(135deg, var(--ion-color-primary) 0%, var(--ion-color-secondary) 100%);
        font-weight: 600;
      }
    }

    @media (max-width: 576px) {
      .receipt-container {
        padding: 16px;
      }

      .items-table {
        .table-header,
        .table-row {
          grid-template-columns: 1.5fr 50px 70px 80px;
          font-size: 11px;
        }

        .table-row .item-thumbnail {
          width: 35px;
          height: 35px;
        }
      }

      .receipt-section .info-row {
        flex-direction: column;
        gap: 4px;

        .label {
          min-width: auto;
        }

        .value {
          text-align: left;
        }
      }
    }
  `],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ReceiptModalComponent {
  @Input() order: any;

  constructor(private modalCtrl: ModalController) {}

  dismiss() {
    this.modalCtrl.dismiss();
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'Pending': 'warning',
      'Processing': 'primary',
      'Shipped': 'secondary',
      'Delivered': 'success',
      'Cancelled': 'danger'
    };
    return colors[status] || 'medium';
  }

  printReceipt() {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      alert('Please allow pop-ups to print receipt');
      return;
    }

    const itemsList = this.order.items.map((item: any) => 
      `<tr>
        <td>${item.name}</td>
        <td style="text-align: center;">x${item.quantity}</td>
        <td style="text-align: right;">₱${item.price.toFixed(2)}</td>
        <td style="text-align: right;">₱${(item.price * item.quantity).toFixed(2)}</td>
      </tr>`
    ).join('');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt - ${this.order.orderId}</title>
        <style>
          body {
            font-family: 'Courier New', monospace;
            max-width: 800px;
            margin: 20px auto;
            padding: 20px;
          }
          .receipt {
            border: 2px solid #333;
            padding: 20px;
          }
          .header {
            text-align: center;
            border-bottom: 2px solid #333;
            padding-bottom: 15px;
            margin-bottom: 15px;
          }
          .section {
            margin: 15px 0;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
          }
          th, td {
            padding: 8px;
            border-bottom: 1px solid #ddd;
          }
          th {
            text-align: left;
            background-color: #f5f5f5;
          }
          .totals {
            border-top: 2px solid #333;
            margin-top: 15px;
            padding-top: 10px;
          }
          .total-row {
            font-weight: bold;
            font-size: 16px;
          }
          .footer {
            text-align: center;
            margin-top: 20px;
            padding-top: 15px;
            border-top: 2px dashed #333;
          }
          @media print {
            body { margin: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="receipt">
          <div class="header">
            <h1>ORDER RECEIPT</h1>
            <p><strong>Order ID:</strong> ${this.order.orderId}</p>
            <p>${this.formatDate(this.order.date)}</p>
          </div>

          <div class="section">
            <h3>Customer Information</h3>
            <p><strong>Name:</strong> ${this.order.customerInfo.fullName}</p>
            <p><strong>Phone:</strong> ${this.order.customerInfo.phoneNumber}</p>
            <p><strong>Address:</strong> ${this.order.customerInfo.streetAddress}, ${this.order.customerInfo.city}, ${this.order.customerInfo.stateProvince} ${this.order.customerInfo.postalCode}</p>
          </div>

          <div class="section">
            <h3>Order Items</h3>
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th style="text-align: center;">Qty</th>
                  <th style="text-align: right;">Price</th>
                  <th style="text-align: right;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsList}
              </tbody>
            </table>
          </div>

          <div class="totals">
            <table>
              <tr>
                <td>Subtotal:</td>
                <td style="text-align: right;">₱${this.order.subtotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Delivery Fee:</td>
                <td style="text-align: right;">₱${this.order.deliveryFee.toFixed(2)}</td>
              </tr>
              <tr class="total-row">
                <td>TOTAL:</td>
                <td style="text-align: right;">₱${this.order.total.toFixed(2)}</td>
              </tr>
            </table>
          </div>

          <div class="section">
            <p><strong>Payment Method:</strong> ${this.order.paymentMethod}</p>
            <p><strong>Status:</strong> ${this.order.status}</p>
            ${this.order.orderNotes ? `<p><strong>Notes:</strong> ${this.order.orderNotes}</p>` : ''}
          </div>

          <div class="footer">
            <p>Thank you for your order!</p>
            <p><small>This is a computer-generated receipt</small></p>
          </div>
        </div>
        <div class="no-print" style="text-align: center; margin-top: 20px;">
          <button onclick="window.print()" style="padding: 10px 20px; font-size: 16px;">Print Receipt</button>
          <button onclick="window.close()" style="padding: 10px 20px; font-size: 16px; margin-left: 10px;">Close</button>
        </div>
      </body>
      </html>
    `);
    
    printWindow.document.close();
  }
}