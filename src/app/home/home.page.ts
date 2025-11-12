import { Component } from '@angular/core';
import { IonicModule, ToastController, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class HomePage {
  selectedCategory: string = 'all';

  // Dog Photo Spot 1 - Small Grid
  dogPhotos1 = [
    {
      image: 'assets/images/dogy1.jpg',
      caption: 'Max enjoying his meal'
    },
    {
      image: 'assets/images/dog2.png',
      caption: 'Bella loves Chowly'
    },
    {
      image: 'assets/images/dogy3.jpg',
      caption: 'Charlie after dinner'
    },
    {
      image: 'assets/images/luna.jpg',
      caption: 'Lunas favorite treat'
    }
  ];

  // Featured Dog Photo - Large Single Photo
  featuredDogPhoto = {
    image: 'assets/images/belle.jpg',
    caption: 'Meet Rocky - A Chowly Success Story',
    story: 'Rocky was a picky eater until his owner discovered Chowly. Now he finishes every meal and has more energy than ever! His shiny coat and happy tail wags are proof that quality nutrition makes all the difference.'
  };

  // Dog Gallery - Multiple Photos
  dogGallery = [
    { image: 'assets/images/d1.jpg', name: 'Buddy' },
    { image: 'assets/images/d2.jpg', name: 'Daisy' },
    { image: 'assets/images/d3.jpg', name: 'Cooper' },
    { image: 'assets/images/d4.jpg', name: 'Molly' },
    { image: 'assets/images/d5.jpg', name: 'Duke' },
    { image: 'assets/images/d6.jpg', name: 'Sadie' }
  ];

  products = [
    {
      id: 'prod-1',
      name: 'Beef Delight',
      price: 299,
      image: 'assets/images/df4.jpg',
      description: 'Premium beef formula with vegetables and vitamins',
      rating: 4.8,
      reviews: 245
    },
    {
      id: 'prod-2',
      name: 'Chicken Feast',
      price: 249,
      image: 'assets/images/df5.jpg',
      description: 'Tender chicken with brown rice and essential nutrients',
      rating: 4.9,
      reviews: 312
    },
    {
      id: 'prod-3',
      name: 'Salmon Supreme',
      price: 349,
      image: 'assets/images/df1.jpg',
      description: 'Wild-caught salmon with omega-3 fatty acids',
      rating: 4.7,
      reviews: 189
    }
  ];

  flashDeals = [
    {
      id: 'deal-1',
      title: 'Beef Bundle Pack',
      name: 'Beef Bundle Pack',
      description: '5kg Premium Beef Formula - Perfect for large breeds',
      image: 'assets/images/df2.jpg',
      originalPrice: 1495,
      salePrice: 1196,
      price: 1196,
      discount: 20,
      timeLeft: '2h 45m'
    },
    {
      id: 'deal-2',
      title: 'Puppy Starter Kit',
      name: 'Puppy Starter Kit',
      description: 'Complete nutrition set for puppies with training treats',
      image: 'assets/images/df3.jpg',
      originalPrice: 899,
      salePrice: 629,
      price: 629,
      discount: 30,
      timeLeft: '5h 12m'
    }
  ];

  features = [
    {
      icon: 'leaf-outline',
      title: '100% Natural',
      description: 'No artificial additives or preservatives'
    },
    {
      icon: 'medical-outline',
      title: 'Vet Approved',
      description: 'Formulated by veterinary nutritionists'
    },
    {
      icon: 'shield-checkmark-outline',
      title: 'Quality Assured',
      description: 'Rigorous testing for safety and nutrition'
    },
    {
      icon: 'heart-outline',
      title: 'Made with Love',
      description: 'Crafted with care for your furry friend'
    }
  ];

  benefits = [
    {
      icon: 'checkmark-circle',
      text: 'Real meat as the #1 ingredient'
    },
    {
      icon: 'checkmark-circle',
      text: 'No artificial colors or flavors'
    },
    {
      icon: 'checkmark-circle',
      text: 'Supports healthy digestion and immunity'
    },
    {
      icon: 'checkmark-circle',
      text: 'Veterinary nutritionist formulated'
    },
    {
      icon: 'checkmark-circle',
      text: 'Made in PH with locally-sourced ingredients'
    }
  ];

  testimonials = [
    {
      name: 'Maria Santos',
      avatar: 'https://i.pinimg.com/1200x/db/e9/a2/dbe9a2d8dcf5bf4c61ddfdded6d3145f.jpg',
      review: 'My dog Max absolutely loves Chowly! His coat is shinier and he has so much more energy. Best decision ever switching to this brand!'
    },
    {
      name: 'Juan dela Cruz',
      avatar: 'https://i.pinimg.com/1200x/e4/57/23/e457233bd1984f30c67b4484d41d667a.jpg',
      review: 'Switched to Chowly 3 months ago and the difference is incredible. My picky eater now finishes every meal. Highly recommend to all pet owners!'
    },
    {
      name: 'Sofia Reyes',
      avatar: 'https://i.pinimg.com/736x/ea/c7/71/eac771cdd823aa82f9b0d4f321ab05f2.jpg',
      review: 'Finally found a dog food brand I can trust! The ingredients are top-notch and my dogs are healthier than ever. Worth every peso!'
    }
  ];

  faqs = [
    {
      icon: 'help-circle-outline',
      question: 'What makes Chowly different from other dog food brands?',
      answer: 'Chowly uses 100% natural ingredients with real meat as the primary protein source. Our recipes are formulated by veterinary nutritionists and contain no artificial preservatives, colors, or flavors. We also source ingredients locally whenever possible to ensure freshness and support local farmers.'
    },
    {
      icon: 'nutrition-outline',
      question: 'Is Chowly suitable for dogs with allergies?',
      answer: 'Yes! We offer grain-free options and limited ingredient formulas specifically designed for dogs with food sensitivities. Each product clearly lists all ingredients, making it easy to avoid allergens. We recommend consulting with your vet to determine the best formula for your dog.'
    },
    {
      icon: 'paw-outline',
      question: 'How do I transition my dog to Chowly?',
      answer: 'Gradually transition over 7-10 days by mixing Chowly with your current food. Start with 25% Chowly and 75% old food, then increase the Chowly portion every 2-3 days until you reach 100%. This helps prevent digestive upset.'
    },
    {
      icon: 'shield-checkmark-outline',
      question: 'Do you offer a money-back guarantee?',
      answer: 'Absolutely! We\'re confident your dog will love Chowly. If you\'re not satisfied within the first 30 days, we\'ll provide a full refund. Your dog\'s happiness is our priority!'
    }
  ];

  nearbyStores = [
    {
      name: 'Pet Haven - SM Quezon City',
      address: 'North Avenue, Quezon City',
      distance: '2.5 km'
    },
    {
      name: 'Pawsome Pets - Trinoma',
      address: 'EDSA cor. North Avenue',
      distance: '3.1 km'
    },
    {
      name: 'Pet Central - Fairview Terraces',
      address: 'Quirino Highway, Novaliches',
      distance: '5.8 km'
    }
  ];

  constructor(
    private toastController: ToastController,
    private modalController: ModalController,
    private router: Router
  ) {}

  async showWelcomeToast() {
    const toast = await this.toastController.create({
      message: '🎉 Welcome to the Chowly family! Check your email for a special discount code.',
      duration: 4000,
      position: 'top',
      color: 'success',
      buttons: [
        {
          text: 'Thanks!',
          role: 'cancel'
        }
      ]
    });
    await toast.present();
  }

  async openQuickView(product: any) {
    const toast = await this.toastController.create({
      message: `Quick view for ${product.name} coming soon!`,
      duration: 2000,
      position: 'bottom',
      color: 'primary'
    });
    await toast.present();
  }

  // 🔑 Get current user's email
  private getCurrentUserEmail(): string | null {
    const currentUserStr = localStorage.getItem('currentUser');
    if (!currentUserStr) return null;
    
    const currentUser = JSON.parse(currentUserStr);
    return currentUser.email || null;
  }

  // 🛒 Get user-specific cart key
  private getUserCartKey(): string {
    const email = this.getCurrentUserEmail();
    if (!email) return 'cart'; // fallback
    
    return `cart_${email}`;
  }

  // Cart functionality - UPDATED with user-specific cart
  async addToCart(product: any) {
    try {
      // 🔐 Check if user is logged in
      const userEmail = this.getCurrentUserEmail();
      if (!userEmail) {
        const toast = await this.toastController.create({
          message: '🔒 Please login to add items to cart',
          duration: 2500,
          color: 'warning',
          position: 'bottom',
          buttons: [
            {
              text: 'Login',
              handler: () => {
                this.router.navigate(['/login']);
              }
            },
            {
              text: 'Close',
              role: 'cancel'
            }
          ]
        });
        await toast.present();
        return;
      }

      // Get user-specific cart from localStorage
      const cartKey = this.getUserCartKey();
      let cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
      
      // Normalize product ID to string for consistency
      const normalizedProductId = String(product.id);
      
      // Check if product already exists in cart
      const existingItemIndex = cart.findIndex((item: any) => String(item.id) === normalizedProductId);
      
      if (existingItemIndex > -1) {
        // Product exists, increase quantity
        cart[existingItemIndex].quantity += 1;
      } else {
        // Product doesn't exist, add new item
        cart.push({
          id: normalizedProductId,
          name: product.name || product.title,
          price: product.price || product.salePrice,
          image: product.image,
          quantity: 1
        });
      }
      
      // Save updated cart to user-specific localStorage key
      localStorage.setItem(cartKey, JSON.stringify(cart));
      
      // Show success toast
      const toast = await this.toastController.create({
        message: `🛒 ${product.name || product.title} added to cart!`,
        duration: 2000,
        position: 'bottom',
        color: 'success',
        buttons: [
          {
            text: 'View Cart',
            handler: () => {
              this.router.navigate(['/cart']);
            }
          },
          {
            text: 'Close',
            role: 'cancel'
          }
        ]
      });
      await toast.present();
    } catch (error) {
      console.error('Error adding to cart:', error);
      const toast = await this.toastController.create({
        message: '❌ Failed to add item to cart. Please try again.',
        duration: 2000,
        position: 'bottom',
        color: 'danger'
      });
      await toast.present();
    }
  }

  // Get cart count - UPDATED to use user-specific cart
  getCartCount(): number {
    try {
      const cartKey = this.getUserCartKey();
      const cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
      return cart.reduce((total: number, item: any) => total + item.quantity, 0);
    } catch (error) {
      console.error('Error getting cart count:', error);
      return 0;
    }
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }
}