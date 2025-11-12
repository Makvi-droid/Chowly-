import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.page.html',
  styleUrls: ['./orders.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class OrdersPage implements OnInit {
  orders: any[] = [];
  filteredOrders: any[] = [];
  userEmail: string = '';
  
  // Filter options
  selectedStatus: string = 'all';
  statusOptions = [
    { value: 'all', label: 'All Orders' },
    { value: 'Pending', label: 'Pending' },
    { value: 'Processing', label: 'Processing' },
    { value: 'Shipped', label: 'Shipped' },
    { value: 'Delivered', label: 'Delivered' },
    { value: 'Cancelled', label: 'Cancelled' }
  ];

  // Sort options
  selectedSort: string = 'newest';
  sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'highest', label: 'Highest Amount' },
    { value: 'lowest', label: 'Lowest Amount' }
  ];

  constructor(
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private router: Router
  ) {}

  ngOnInit() {
    this.checkLoginStatus();
    this.loadOrders();
  }

  ionViewWillEnter() {
    this.checkLoginStatus();
    this.loadOrders();
  }

  checkLoginStatus() {
    const currentUserStr = localStorage.getItem('currentUser');
    
    if (!currentUserStr) {
      this.router.navigate(['/login']);
      return false;
    }

    const currentUser = JSON.parse(currentUserStr);
    
    if (!currentUser.isLoggedIn) {
      this.router.navigate(['/login']);
      return false;
    }
    
    this.userEmail = currentUser.email;
    return true;
  }

  loadOrders() {
    if (!this.userEmail) return;

    const orderHistoryKey = `order_history_${this.userEmail}`;
    const ordersData = localStorage.getItem(orderHistoryKey);
    
    if (ordersData) {
      this.orders = JSON.parse(ordersData);
      this.applyFilters();
    } else {
      this.orders = [];
      this.filteredOrders = [];
    }
  }

  applyFilters() {
    // Filter by status
    let filtered = this.orders;
    
    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter(order => order.status === this.selectedStatus);
    }

    // Sort orders
    switch (this.selectedSort) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        break;
      case 'highest':
        filtered.sort((a, b) => b.total - a.total);
        break;
      case 'lowest':
        filtered.sort((a, b) => a.total - b.total);
        break;
    }

    this.filteredOrders = filtered;
  }

  onFilterChange() {
    this.applyFilters();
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

  getStatusIcon(status: string): string {
    const icons: { [key: string]: string } = {
      'Pending': 'time-outline',
      'Processing': 'hourglass-outline',
      'Shipped': 'airplane-outline',
      'Delivered': 'checkmark-circle-outline',
      'Cancelled': 'close-circle-outline'
    };
    return icons[status] || 'ellipse-outline';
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

  async viewReceipt(order: any) {
    const { ReceiptModalComponent } = await import('./receipt-modal.component');
    
    const modal = await this.modalCtrl.create({
      component: ReceiptModalComponent,
      componentProps: {
        order: order
      }
    });

    await modal.present();
  }

  getStatusColorHex(status: string): string {
    const colors: { [key: string]: string } = {
      'Pending': '#ffc409',
      'Processing': '#3880ff',
      'Shipped': '#6c757d',
      'Delivered': '#2dd36f',
      'Cancelled': '#eb445a'
    };
    return colors[status] || '#92949c';
  }

  printReceipt(order: any) {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      this.showAlert('Error', 'Please allow pop-ups to print receipt');
      return;
    }

    const itemsList = order.items.map((item: any) => 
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
        <title>Receipt - ${order.orderId}</title>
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
            <p><strong>Order ID:</strong> ${order.orderId}</p>
            <p>${this.formatDate(order.date)}</p>
          </div>

          <div class="section">
            <h3>Customer Information</h3>
            <p><strong>Name:</strong> ${order.customerInfo.fullName}</p>
            <p><strong>Phone:</strong> ${order.customerInfo.phoneNumber}</p>
            <p><strong>Address:</strong> ${order.customerInfo.streetAddress}, ${order.customerInfo.city}, ${order.customerInfo.stateProvince} ${order.customerInfo.postalCode}</p>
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
                <td style="text-align: right;">₱${order.subtotal.toFixed(2)}</td>
              </tr>
              <tr>
                <td>Delivery Fee:</td>
                <td style="text-align: right;">₱${order.deliveryFee.toFixed(2)}</td>
              </tr>
              <tr class="total-row">
                <td>TOTAL:</td>
                <td style="text-align: right;">₱${order.total.toFixed(2)}</td>
              </tr>
            </table>
          </div>

          <div class="section">
            <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
            <p><strong>Status:</strong> ${order.status}</p>
            ${order.orderNotes ? `<p><strong>Notes:</strong> ${order.orderNotes}</p>` : ''}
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

  async reorder(order: any) {
    const alert = await this.alertCtrl.create({
      header: 'Reorder Items',
      message: 'Add all items from this order to your cart?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Add to Cart',
          handler: () => {
            this.addItemsToCart(order.items);
          }
        }
      ]
    });

    await alert.present();
  }

  addItemsToCart(items: any[]) {
    const cartKey = `cart_${this.userEmail}`;
    const currentCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    
    items.forEach(item => {
      const existingItem = currentCart.find((i: any) => i.id === item.id);
      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        currentCart.push({ ...item });
      }
    });

    localStorage.setItem(cartKey, JSON.stringify(currentCart));
    this.showToast('Items added to cart!', 'success');
  }

  async cancelOrder(order: any) {
    if (order.status === 'Delivered' || order.status === 'Cancelled') {
      this.showAlert('Cannot Cancel', 'This order cannot be cancelled.');
      return;
    }

    const alert = await this.alertCtrl.create({
      header: 'Cancel Order',
      message: `Are you sure you want to cancel order ${order.orderId}?`,
      buttons: [
        {
          text: 'No',
          role: 'cancel'
        },
        {
          text: 'Yes, Cancel',
          role: 'destructive',
          handler: () => {
            this.updateOrderStatus(order, 'Cancelled');
          }
        }
      ]
    });

    await alert.present();
  }

  updateOrderStatus(order: any, newStatus: string) {
    const orderHistoryKey = `order_history_${this.userEmail}`;
    const orders = JSON.parse(localStorage.getItem(orderHistoryKey) || '[]');
    
    const orderIndex = orders.findIndex((o: any) => o.orderId === order.orderId);
    if (orderIndex !== -1) {
      orders[orderIndex].status = newStatus;
      localStorage.setItem(orderHistoryKey, JSON.stringify(orders));
      this.loadOrders();
      this.showToast(`Order ${newStatus.toLowerCase()} successfully!`, 'success');
    }
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }

  async showToast(message: string, color: string) {
    const toast = await this.alertCtrl.create({
      message,
      buttons: ['OK'],
      cssClass: `toast-${color}`
    });
    await toast.present();
  }

  getTotalSpent(): number {
    return this.orders.reduce((sum, order) => sum + order.total, 0);
  }

  getTotalOrders(): number {
    return this.orders.length;
  }
}