import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OrderConfirmationModal } from './order-confirmation-modal.component';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class CartPage implements OnInit {
  cart: any[] = [];
  total = 0;
  deliveryFee = 0;
  
  // Payment related
  selectedPaymentMethod: string = '';
  paymentMethods = [
    { 
      id: 'cod', 
      name: 'Cash on Delivery', 
      icon: 'cash-outline',
      description: 'Pay when you receive your order'
    },
    { 
      id: 'gcash', 
      name: 'GCash', 
      icon: 'phone-portrait-outline',
      description: 'Pay securely via GCash'
    },
    { 
      id: 'paymaya', 
      name: 'PayMaya', 
      icon: 'card-outline',
      description: 'Pay securely via PayMaya'
    },
    { 
      id: 'card', 
      name: 'Credit/Debit Card', 
      icon: 'card-outline',
      description: 'Visa, Mastercard, etc.'
    }
  ];

  // User info
  userInfo: any = {};
  showPaymentSection = false;

  // Order notes
  orderNotes: string = '';

  constructor(
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private router: Router
  ) {}

  ngOnInit() {
    this.checkLoginStatus();
    this.loadCart();
    this.loadUserInfo();
  }

  ionViewWillEnter() {
    this.checkLoginStatus();
    this.loadCart();
    this.loadUserInfo();
    
    // Check if returning from profile edit
    const returnFromProfile = sessionStorage.getItem('returnFromProfile');
    if (returnFromProfile === 'true') {
      sessionStorage.removeItem('returnFromProfile');
      // Reload user info to get updated address
      this.loadUserInfo();
      
      // If payment section was open, keep it open
      const wasShowingPayment = sessionStorage.getItem('showPaymentSection');
      if (wasShowingPayment === 'true') {
        this.showPaymentSection = true;
        sessionStorage.removeItem('showPaymentSection');
        
        // Scroll to payment section after view is ready
        setTimeout(() => {
          document.getElementById('payment-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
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
    
    return true;
  }

  private getCurrentUserEmail(): string | null {
    const currentUserStr = localStorage.getItem('currentUser');
    if (!currentUserStr) return null;
    
    const currentUser = JSON.parse(currentUserStr);
    return currentUser.email || null;
  }

  private getUserCartKey(): string {
    const email = this.getCurrentUserEmail();
    if (!email) return 'cart';
    
    return `cart_${email}`;
  }

  loadUserInfo() {
    const profileData = localStorage.getItem('userProfile');
    if (profileData) {
      this.userInfo = JSON.parse(profileData);
    }
  }

  loadCart() {
    const cartKey = this.getUserCartKey();
    const rawCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    
    const mergedCart = rawCart.reduce((acc: any[], item: any) => {
      const normalizedId = String(item.id);
      const existingItem = acc.find(i => String(i.id) === normalizedId);
      
      if (existingItem) {
        existingItem.quantity += item.quantity || 1;
      } else {
        acc.push({
          ...item,
          id: normalizedId,
          quantity: item.quantity || 1
        });
      }
      
      return acc;
    }, []);
    
    this.cart = mergedCart;
    this.saveCart();
    this.calculateTotal();
  }

  calculateTotal() {
    const subtotal = this.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    
    // Calculate delivery fee based on total
    if (subtotal > 0 && subtotal < 500) {
      this.deliveryFee = 50;
    } else {
      this.deliveryFee = 0;
    }
    
    this.total = subtotal + this.deliveryFee;
  }

  get subtotal(): number {
    return this.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  increaseQuantity(item: any) {
    item.quantity++;
    this.saveCart();
  }

  decreaseQuantity(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      this.saveCart();
    } else {
      this.removeItem(item);
    }
  }

  async removeItem(item: any) {
    const alert = await this.alertCtrl.create({
      header: 'Remove Item',
      message: `Remove ${item.name} from cart?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Remove',
          role: 'destructive',
          handler: () => {
            this.cart = this.cart.filter((i) => String(i.id) !== String(item.id));
            this.saveCart();
          },
        },
      ],
    });

    await alert.present();
  }

  saveCart() {
    const cartKey = this.getUserCartKey();
    localStorage.setItem(cartKey, JSON.stringify(this.cart));
    this.calculateTotal();
  }

  async clearCart() {
    const alert = await this.alertCtrl.create({
      header: 'Clear Cart',
      message: 'Are you sure you want to remove all items from your cart?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Clear',
          role: 'destructive',
          handler: () => {
            const cartKey = this.getUserCartKey();
            localStorage.removeItem(cartKey);
            this.cart = [];
            this.total = 0;
            this.showPaymentSection = false;
          },
        },
      ],
    });

    await alert.present();
  }

  proceedToPayment() {
    if (this.cart.length === 0) {
      this.showAlert('Empty Cart', 'Your cart is empty. Add some items before checking out!');
      return;
    }

    // Check if user has complete profile info
    if (!this.userInfo.fullName || !this.userInfo.phoneNumber || !this.userInfo.streetAddress) {
      this.showIncompleteProfileAlert();
      return;
    }

    this.showPaymentSection = true;
    setTimeout(() => {
      document.getElementById('payment-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  async showIncompleteProfileAlert() {
    const alert = await this.alertCtrl.create({
      header: 'Complete Your Profile',
      message: 'Please complete your profile information (name, phone, address) before proceeding to checkout.',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Go to Profile',
          handler: () => {
            this.editAddress();
          }
        }
      ]
    });

    await alert.present();
  }

  // New method to handle edit address
  editAddress() {
    // Save current state
    sessionStorage.setItem('showPaymentSection', this.showPaymentSection.toString());
    sessionStorage.setItem('navigatedFromCart', 'true');
    
    // Navigate to profile
    this.router.navigate(['/profile'], {
      state: { returnTo: '/cart' }
    });
  }

  selectPaymentMethod(methodId: string) {
    this.selectedPaymentMethod = methodId;
  }

  async confirmOrder() {
    if (!this.selectedPaymentMethod) {
      this.showAlert('Select Payment Method', 'Please select a payment method to continue.');
      return;
    }

    const selectedMethod = this.paymentMethods.find(m => m.id === this.selectedPaymentMethod);

    const modal = await this.modalCtrl.create({
      component: OrderConfirmationModal,
      componentProps: {
        order: {
          items: this.cart,
          subtotal: this.subtotal,
          deliveryFee: this.deliveryFee,
          total: this.total,
          paymentMethod: selectedMethod?.name,
          customerInfo: this.userInfo,
          orderNotes: this.orderNotes
        }
      },
      cssClass: 'order-confirmation-modal'
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data?.confirmed) {
      this.processOrder();
    }
  }

  processOrder() {
    // Generate order details
    const order = {
      orderId: this.generateOrderId(),
      date: new Date().toISOString(),
      items: this.cart,
      subtotal: this.subtotal,
      deliveryFee: this.deliveryFee,
      total: this.total,
      paymentMethod: this.paymentMethods.find(m => m.id === this.selectedPaymentMethod)?.name,
      customerInfo: this.userInfo,
      orderNotes: this.orderNotes,
      status: 'Pending'
    };

    // Save order to order history
    this.saveOrderToHistory(order);

    // Clear cart
    const cartKey = this.getUserCartKey();
    localStorage.removeItem(cartKey);
    this.cart = [];
    this.total = 0;
    this.showPaymentSection = false;
    this.selectedPaymentMethod = '';
    this.orderNotes = '';

    // Show receipt
    this.showReceipt(order);
  }

  generateOrderId(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `ORD-${timestamp}-${random}`;
  }

  saveOrderToHistory(order: any) {
    const email = this.getCurrentUserEmail();
    if (!email) return;

    const orderHistoryKey = `order_history_${email}`;
    const existingOrders = JSON.parse(localStorage.getItem(orderHistoryKey) || '[]');
    existingOrders.unshift(order);
    
    // Keep only last 50 orders
    if (existingOrders.length > 50) {
      existingOrders.length = 50;
    }
    
    localStorage.setItem(orderHistoryKey, JSON.stringify(existingOrders));
  }

  async showReceipt(order: any) {
    const alert = await this.alertCtrl.create({
      header: '🎉 Order Placed Successfully!',
      subHeader: `Order ID: ${order.orderId}`,
      message: `Your order has been placed and is being processed. You will receive a confirmation shortly.`,
      buttons: [
        {
          text: 'Continue Shopping',
          handler: () => {
            this.router.navigate(['/home']);
          }
        }
      ]
    });

    await alert.present();
  }

  async showAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: ['OK'],
    });
    await alert.present();
  }
}