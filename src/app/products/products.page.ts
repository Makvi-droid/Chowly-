import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController, ModalController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class ProductsPage implements OnInit {
  searchTerm = '';
  selectedCategory = 'All';
  cartCount = 0;
  loading = false;
  
  // New features
  viewMode: 'grid' | 'list' = 'grid';
  showSortMenu = false;
  currentSort = 'name-asc';
  favorites: number[] = [];
  showFavoritesOnly = false;

  // Product detail modal
  selectedProduct: any = null;
  showProductModal = false;

  categories = ['All', 'Puppy', 'Adult', 'Organic', 'Wet Food', 'Dry Food'];

  products = [
    {
      id: 1,
      name: 'Adult Dog Food (Beef)',
      category: 'Adult',
      price: 399,
      image: 'https://down-ph.img.susercontent.com/file/ph-11134207-7r98p-lwk1terrx5y9ce',
      description: 'Nutritious beef-flavored dog food for adult dogs.',
      fullDescription: 'Premium quality beef-flavored dog food specially formulated for adult dogs. Rich in protein, vitamins, and minerals to support your dog\'s health and vitality. Made with real beef and wholesome ingredients.',
      weight: '5kg',
      ingredients: 'Beef, Whole Grain Rice, Chicken Fat, Vitamins & Minerals',
      rating: 4,
      reviews: 128,
      inStock: true,
      sku: 'ADF-BEEF-001'
    },
    {
      id: 2,
      name: 'Royal Canin Puppy Mini',
      category: 'Puppy',
      price: 549,
      image: 'https://tse3.mm.bing.net/th/id/OIP.CFY97zKIrCtyP2kk8mk0LAHaKe?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
      description: 'Specially formulated dry food for small-breed puppies.',
      fullDescription: 'Tailored nutrition for small breed puppies up to 10 months old. Supports immune system development, promotes healthy digestion, and provides optimal energy for growing puppies.',
      weight: '2kg',
      ingredients: 'Chicken, Rice, Fish Oil, Prebiotics, Essential Vitamins',
      rating: 5,
      reviews: 256,
      inStock: true,
      sku: 'RC-MINI-002'
    },
    {
      id: 3,
      name: 'SmartHeart Gold Chicken & Liver',
      category: 'Adult',
      price: 320,
      image: 'https://dogsshop.in/wp-content/uploads/2023/03/Smartheart-chicken-and-liver.jpg',
      description: 'Delicious chicken and liver flavor packed with vitamins.',
      fullDescription: 'A perfect blend of chicken and liver that dogs love! Enriched with vitamins A, D, and E, plus calcium for strong bones. Contains natural antioxidants for a healthy immune system.',
      weight: '3kg',
      ingredients: 'Chicken, Liver, Corn, Soybean Meal, Vitamins',
      rating: 4,
      reviews: 89,
      inStock: true,
      sku: 'SH-CHL-003'
    },
    {
      id: 4,
      name: 'Aozi Natural Dog Food',
      category: 'Organic',
      price: 470,
      image: 'https://lzd-img-global.slatic.net/g/p/7ff66e3271d6f85d26670c17079229b2.jpg_720x720q80.jpg_.webp',
      description: 'Organic dog food made from natural ingredients.',
      fullDescription: 'Premium organic dog food made with 100% natural ingredients. No artificial colors, flavors, or preservatives. Perfect for dogs with sensitive stomachs or food allergies.',
      weight: '4kg',
      ingredients: 'Organic Chicken, Sweet Potato, Peas, Flaxseed',
      rating: 5,
      reviews: 198,
      inStock: true,
      sku: 'AZ-NAT-004'
    },
    {
      id: 5,
      name: 'CrunchPup Kibble',
      category: 'Dry Food',
      price: 299,
      image: 'https://i.pinimg.com/1200x/c9/1b/b9/c91bb9bcfe29a8e8e1c34af60c3a71d4.jpg',
      description: 'Crunchy, nutrient-packed kibble that supports oral health and long-lasting energy.',
      fullDescription: 'Crunchy kibble designed to promote dental health while providing complete nutrition. The unique texture helps reduce plaque and tartar buildup naturally.',
      weight: '3.5kg',
      ingredients: 'Chicken Meal, Brown Rice, Oats, Salmon Oil',
      rating: 4,
      reviews: 156,
      inStock: true,
      sku: 'CP-KIB-005'
    },
    {
      id: 6,
      name: 'BarkBlend Crunchies',
      category: 'Dry Food',
      price: 189,
      image: 'https://i.pinimg.com/736x/30/9a/01/309a01235be92aa821b5f11527764b17.jpg',
      description: 'A mix of chicken and brown rice bites for balanced nutrition in every crunch.',
      fullDescription: 'Perfectly balanced dry food featuring real chicken and wholesome brown rice. Each crunchy bite delivers essential nutrients while supporting digestive health. Ideal for dogs of all sizes and breeds.',
      weight: '2.5kg',
      ingredients: 'Chicken, Brown Rice, Corn, Vitamins & Minerals',
      rating: 4,
      reviews: 142,
      inStock: true,
      sku: 'BB-CRU-006'
    },
    {
      id: 7,
      name: 'Pawlicious GravyMix',
      category: 'Wet Food',
      price: 189,
      image: 'https://i.pinimg.com/736x/5e/ec/6c/5eec6ce8b3fb07d25a91992b1b190381.jpg',
      description: 'Meaty chunks coated in rich gravy for a mouthwatering meal every time.',
      fullDescription: 'Tender meat chunks swimming in savory gravy that dogs can\'t resist. High moisture content helps with hydration while providing complete nutrition. Perfect as a meal or mixed with dry food.',
      weight: '400g',
      ingredients: 'Beef, Chicken Broth, Carrots, Thickening Agents, Vitamins',
      rating: 5,
      reviews: 203,
      inStock: true,
      sku: 'PL-GRV-007'
    },
    {
      id: 8,
      name: 'JuicyBark Stew',
      category: 'Wet Food',
      price: 199,
      image: 'https://i.pinimg.com/736x/2e/43/db/2e43db2266ef8e701b322249efa8a348.jpg',
      description: 'A hearty stew with tender chunks of meat and veggies simmered in savory broth.',
      fullDescription: 'Home-style stew made with premium cuts of meat and garden vegetables. Slow-cooked to perfection for maximum flavor and digestibility. Contains no artificial preservatives or fillers.',
      weight: '375g',
      ingredients: 'Lamb, Potatoes, Green Beans, Beef Broth, Natural Flavors',
      rating: 4,
      reviews: 167,
      inStock: true,
      sku: 'JB-STW-008'
    },
    {
      id: 9,
      name: 'TenderTail Loaf',
      category: 'Wet Food',
      price: 289,
      image: 'https://i.pinimg.com/736x/b6/9b/f8/b69bf8ed6bf79892b4099110dae6ed20.jpg',
      description: 'Soft, meaty loaf-style wet food packed with protein for strong, satisfied dogs.',
      fullDescription: 'Premium loaf-style wet food with exceptionally high protein content. Smooth texture perfect for senior dogs or those with dental issues. Made from real meat with no by-products.',
      weight: '500g',
      ingredients: 'Turkey, Chicken Liver, Eggs, Rice, Essential Nutrients',
      rating: 5,
      reviews: 221,
      inStock: true,
      sku: 'TT-LOF-009'
    },
    {
      id: 10,
      name: 'TailCrunch Premium',
      category: 'Dry Food',
      price: 479,
      image: 'https://i.pinimg.com/1200x/f0/ec/66/f0ec66ac8731875ca6f3c7756093cc07.jpg',
      description: 'Premium-grade dry food with vitamins for shiny coats and strong bones.',
      fullDescription: 'Top-tier nutrition featuring premium protein sources and a specialized vitamin blend. Omega fatty acids promote lustrous coats while calcium and phosphorus ensure strong bone development. Veterinarian recommended.',
      weight: '6kg',
      ingredients: 'Salmon, Duck Meal, Quinoa, Fish Oil, Glucosamine, Vitamins',
      rating: 5,
      reviews: 312,
      inStock: true,
      sku: 'TC-PRE-010'
    },
    {
      id: 11,
      name: 'WoofBowl Delight',
      category: 'Wet Food',
      price: 239,
      image: 'https://i.pinimg.com/1200x/61/35/dc/6135dc83de44fa9ed0c65674d7477517.jpg',
      description: 'A slow-cooked blend of beef, carrots, and peas for a comforting homemade taste.',
      fullDescription: 'Comfort food for dogs! This slow-cooked recipe combines premium beef with farm-fresh vegetables. The gentle cooking process preserves nutrients and creates that irresistible homemade flavor dogs love.',
      weight: '450g',
      ingredients: 'Beef, Carrots, Peas, Brown Gravy, Parsley, Vitamins',
      rating: 4,
      reviews: 189,
      inStock: true,
      sku: 'WB-DEL-011'
    },
    {
      id: 12,
      name: 'MeatyMuzzle Casserole',
      category: 'Wet Food',
      price: 219,
      image: 'https://i.pinimg.com/1200x/2a/92/3f/2a923fab03feaca451da9c71d52a75e2.jpg',
      description: 'Loaded with flavor and nutrition, ideal for picky eaters and pampered pups.',
      fullDescription: 'Rich and hearty casserole that even the pickiest eaters can\'t resist. Packed with premium proteins and vegetables in a savory sauce. Perfect for dogs who need extra encouragement at mealtime.',
      weight: '425g',
      ingredients: 'Chicken, Turkey, Sweet Potatoes, Spinach, Chicken Broth, Minerals',
      rating: 4,
      reviews: 174,
      inStock: true,
      sku: 'MM-CAS-012'
    },
    {
      id: 13,
      name: 'MunchMate DryMix',
      category: 'Dry Food',
      price: 199,
      image: 'https://i.pinimg.com/1200x/83/a0/9d/83a09d357d2f54dcdb0fc4c9abac41a3.jpg',
      description: 'Combines real meat and whole grains for a delicious and complete daily meal.',
      fullDescription: 'Balanced nutrition made simple. Real meat is the first ingredient, combined with wholesome whole grains for sustained energy. A reliable daily meal that dogs enjoy and owners trust.',
      weight: '4kg',
      ingredients: 'Chicken, Whole Wheat, Barley, Chicken Fat, Vitamins & Minerals',
      rating: 4,
      reviews: 145,
      inStock: true,
      sku: 'MM-DRY-013'
    },
    {
      id: 14,
      name: 'AlphaBite Formula',
      category: 'Dry Food',
      price: 279,
      image: 'https://i.pinimg.com/1200x/9a/eb/0e/9aeb0eecd6fdb078463133e0793182d0.jpg',
      description: 'High-protein, low-fat kibble crafted for strong, confident, and active dogs.',
      fullDescription: 'Performance nutrition for active dogs. High protein content builds lean muscle while low fat formula helps maintain ideal weight. Perfect for working dogs and athletic breeds.',
      weight: '5kg',
      ingredients: 'Chicken Meal, Turkey Meal, Peas, Lentils, Chicken Fat, L-Carnitine',
      rating: 5,
      reviews: 287,
      inStock: true,
      sku: 'AB-FOR-014'
    },
    {
      id: 15,
      name: 'Wholesome Woof',
      category: 'Organic',
      price: 199,
      image: 'https://i.pinimg.com/1200x/03/a6/ed/03a6ed02912ee909c92fc7e5f55e9e70.jpg',
      description: 'A pure, plant-powered mix that promotes gut health and boosts natural energy.',
      fullDescription: 'Plant-forward nutrition with added prebiotics and probiotics for optimal gut health. Energizing blend of organic grains, vegetables, and plant proteins. Supports natural immunity and vitality.',
      weight: '3kg',
      ingredients: 'Organic Oats, Quinoa, Chickpeas, Pumpkin, Probiotics, Vitamins',
      rating: 4,
      reviews: 162,
      inStock: true,
      sku: 'WW-ORG-015'
    },
    {
      id: 16,
      name: 'NaturePaw Feast',
      category: 'Organic',
      price: 349,
      image: 'https://i.pinimg.com/1200x/bb/c2/f9/bbc2f9a232364c4395db989167c70406.jpg',
      description: 'A grain-free recipe made with organic vegetables and ethically raised meat.',
      fullDescription: 'Premium grain-free formula featuring ethically sourced proteins and certified organic vegetables. Free from corn, wheat, and soy. Ideal for dogs with grain sensitivities or owners seeking the highest quality nutrition.',
      weight: '5kg',
      ingredients: 'Organic Free-Range Chicken, Organic Carrots, Organic Broccoli, Sweet Potato',
      rating: 5,
      reviews: 234,
      inStock: true,
      sku: 'NP-FST-016'
    },
    {
      id: 17,
      name: 'EcoBark Bites',
      category: 'Organic',
      price: 169,
      image: 'https://i.pinimg.com/736x/d4/90/a3/d490a39bff66d9ffa1f8f01f06bd33be.jpg',
      description: 'Sustainably sourced and eco-friendly, perfect for health-conscious pet parents.',
      fullDescription: 'Environmentally responsible dog food made with sustainably sourced ingredients. Eco-friendly packaging reduces carbon footprint. Nutritious formula that\'s good for your dog and the planet.',
      weight: '3kg',
      ingredients: 'Sustainable Fish, Organic Brown Rice, Peas, Hemp Protein, Algae Oil',
      rating: 4,
      reviews: 138,
      inStock: true,
      sku: 'EB-BIT-017'
    },
    {
      id: 18,
      name: 'GreenTail Naturals',
      category: 'Organic',
      price: 189,
      image: 'https://i.pinimg.com/736x/d4/90/a3/d490a39bff66d9ffa1f8f01f06bd33be.jpg',
      description: 'A farm-to-bowl recipe filled with natural greens, grains, and grass-fed protein.',
      fullDescription: 'Farm-fresh ingredients delivered straight to your dog\'s bowl. Grass-fed beef provides premium protein while organic greens add essential nutrients. A wholesome meal your dog will love.',
      weight: '4kg',
      ingredients: 'Grass-Fed Beef, Organic Spinach, Organic Kale, Ancient Grains, Flaxseed',
      rating: 4,
      reviews: 191,
      inStock: true,
      sku: 'GT-NAT-018'
    },
    {
      id: 19,
      name: 'PurePup Organics',
      category: 'Organic',
      price: 219,
      image: 'https://i.pinimg.com/1200x/10/5c/31/105c31706c92f673e94a7b0f96874357.jpg',
      description: 'Made from 100% certified organic ingredients with no artificial additives or fillers.',
      fullDescription: 'Certified organic from every angle. Every ingredient meets strict organic standards with zero artificial additives, colors, or preservatives. Pure nutrition in its most natural form.',
      weight: '3.5kg',
      ingredients: 'Certified Organic Chicken, Organic Sweet Potato, Organic Blueberries, Organic Coconut Oil',
      rating: 5,
      reviews: 267,
      inStock: true,
      sku: 'PP-ORG-019'
    },
    {
      id: 20,
      name: 'BarkBoost Pro',
      category: 'Adult',
      price: 149,
      image: 'https://i.pinimg.com/1200x/29/23/a9/2923a98473e0d2817d9275d88076a56c.jpg',
      description: 'Packed with antioxidants and vitamins to maintain peak performance and immune strength.',
      fullDescription: 'Advanced nutrition formula with antioxidant-rich ingredients to support immune health. Vitamins C and E, plus selenium, work together to keep your adult dog in peak condition. Great value for comprehensive nutrition.',
      weight: '4kg',
      ingredients: 'Chicken, Brown Rice, Cranberries, Blueberries, Vitamin E, Selenium',
      rating: 4,
      reviews: 176,
      inStock: true,
      sku: 'BB-PRO-020'
    },
    {
      id: 21,
      name: 'Waggy Beginnings',
      category: 'Puppy',
      price: 129,
      image: 'https://i.pinimg.com/736x/6d/c5/a6/6dc5a6edf5a827b68ccfaaddff8cb6e5.jpg',
      description: 'Made with real chicken and rice for a nutritious start to your puppys lifelong journey.',
      fullDescription: 'The perfect first food for your new puppy. Real chicken provides easily digestible protein while rice offers gentle carbohydrates. Supports healthy growth from the very beginning.',
      weight: '2kg',
      ingredients: 'Real Chicken, White Rice, Chicken Fat, DHA, Calcium, Puppy Vitamins',
      rating: 5,
      reviews: 298,
      inStock: true,
      sku: 'WB-PUP-021'
    },
    {
      id: 22,
      name: 'Little Paws Munchies',
      category: 'Puppy',
      price: 349,
      image: 'https://i.pinimg.com/736x/4b/c6/8d/4bc68d796e9a27267c1855736571220e.jpg',
      description: 'Small-sized kibble designed for easy chewing and packed with nutrients for growing pups.',
      fullDescription: 'Specially sized kibble perfect for tiny mouths. Nutrient-dense formula supports rapid growth and development in small breed puppies. Easy to chew and digest for young pups.',
      weight: '2.5kg',
      ingredients: 'Turkey, Salmon, Rice, Egg, DHA, Small Breed Mineral Blend',
      rating: 5,
      reviews: 245,
      inStock: true,
      sku: 'LP-MUN-022'
    },
    {
      id: 23,
      name: 'PrimeBite Meal',
      category: 'Adult',
      price: 229,
      image: 'https://i.pinimg.com/1200x/ce/53/a7/ce53a7c723b50d111a10e6354719d0f8.jpg',
      description: 'Complete nutrition with the perfect protein-fat balance for active adult dogs.',
      fullDescription: 'Scientifically balanced nutrition for adult dogs. Optimal protein-to-fat ratio maintains muscle mass and healthy weight. Complete and balanced for daily feeding.',
      weight: '5kg',
      ingredients: 'Beef, Lamb Meal, Barley, Chicken Fat, Glucosamine, Balanced Minerals',
      rating: 4,
      reviews: 183,
      inStock: true,
      sku: 'PB-MEL-023'
    },
    {
      id: 24,
      name: 'PowerPaw Blend',
      category: 'Adult',
      price: 149,
      image: 'https://i.pinimg.com/736x/4e/84/ec/4e84ec4cedf2ea0a606d1de642aabc74.jpg',
      description: 'Fuel your dogs daily adventures with energy-boosting ingredients and natural flavor.',
      fullDescription: 'High-energy formula for dogs who love adventure. Complex carbohydrates provide sustained energy while protein supports muscle recovery. Natural flavors dogs can\'t resist.',
      weight: '4kg',
      ingredients: 'Chicken, Oats, Barley, Chicken Fat, Natural Flavors, B-Vitamins',
      rating: 4,
      reviews: 157,
      inStock: true,
      sku: 'PP-BLD-024'
    },
    {
      id: 25,
      name: 'Tiny Tummies',
      category: 'Puppy',
      price: 179,
      image: 'https://i.pinimg.com/1200x/48/c2/c9/48c2c9e2c5ea76aea15b39529eb9f07a.jpg',
      description: 'Gentle on little stomachs, this puppy formula supports healthy digestion and growth.',
      fullDescription: 'Gentle formula specifically designed for sensitive puppy tummies. Easily digestible proteins and prebiotics support healthy gut development. Reduces upset stomachs during the transition to solid food.',
      weight: '2kg',
      ingredients: 'Chicken, Rice, Prebiotics, Pumpkin, Gentle Fiber Blend, Digestive Enzymes',
      rating: 5,
      reviews: 214,
      inStock: true,
      sku: 'TT-PUP-025'
    },
    {
      id: 26,
      name: 'PupStart Formula',
      category: 'Puppy',
      price: 269,
      image: 'https://i.pinimg.com/1200x/34/39/28/343928eaced392e9057e92fbf5aca5d1.jpg',
      description: 'Enriched with DHA and calcium for strong bones, sharp minds, and playful energy.',
      fullDescription: 'Complete development support for growing puppies. DHA from fish oil supports brain and eye development while calcium and phosphorus build strong bones and teeth. Everything a puppy needs to thrive.',
      weight: '3kg',
      ingredients: 'Chicken, Fish Oil (DHA), Calcium Carbonate, Phosphorus, Vitamins D & E',
      rating: 5,
      reviews: 276,
      inStock: true,
      sku: 'PS-FOR-026'
    },
    {
      id: 27,
      name: 'PuppyGrow Mix',
      category: 'Puppy',
      price: 179,
      image: 'https://i.pinimg.com/1200x/ce/8e/3e/ce8e3e703f95dc2510e53676ea425b4f.jpg',
      description: 'A tasty, high-protein mix that builds strong muscles and supports early development.',
      fullDescription: 'High-protein formula promotes healthy muscle development in growing puppies. Balanced nutrition supports all aspects of early development including bones, teeth, and immune system.',
      weight: '2.5kg',
      ingredients: 'Chicken, Turkey Meal, Salmon, Egg Protein, Calcium, Growth Vitamins',
      rating: 4,
      reviews: 189,
      inStock: true,
      sku: 'PG-MIX-027'
    },
    {
      id: 28,
      name: 'StrongTail Formula',
      category: 'Adult',
      price: 239,
      image: 'https://i.pinimg.com/736x/a6/3c/88/a63c886ff99abbdd0679750e728aaaf1.jpg',
      description: 'Strengthens muscles, improves coat health, and supports a strong, happy adult life.',
      fullDescription: 'Comprehensive adult dog nutrition. High-quality proteins build lean muscle while omega fatty acids promote a lustrous coat. Includes joint support ingredients for long-term mobility.',
      weight: '5kg',
      ingredients: 'Beef, Fish Oil, Flaxseed, Glucosamine, Chondroitin, Zinc',
      rating: 4,
      reviews: 195,
      inStock: true,
      sku: 'ST-FOR-028'
    },
    {
      id: 29,
      name: 'Canine Cravings',
      category: 'Wet Food',
      price: 189,
      image: 'https://i.pinimg.com/1200x/56/99/e5/5699e5cef9a95e626cfde0812c74dfe5.jpg',
      description: 'Irresistibly tasty meals crafted with premium ingredients your dog will always crave.',
      fullDescription: 'Gourmet wet food that makes every meal special. Premium cuts of meat in savory gravy create an irresistible aroma and flavor. Made with restaurant-quality ingredients your dog will beg for.',
      weight: '400g',
      ingredients: 'Prime Beef, Chicken Liver, Carrots, Peas, Rich Gravy, Herbs',
      rating: 5,
      reviews: 329,
      inStock: true,
      sku: 'CC-WET-029'
    },
    {
      id: 30,
      name: 'FurEver Chow',
      category: 'Dry Food',
      price: 249,
      image: 'https://i.pinimg.com/1200x/88/57/7d/88577dcdf852d3cd071abb20a52d8ae3.jpg',
      description: 'Wholesome dog food made to support strong muscles and a shiny coat from puppyhood to adulthood.',
      fullDescription: 'Life-stage nutrition that grows with your dog. Balanced formula suitable for all life stages, from puppy to adult. Supports muscle development and coat health throughout your dog\'s life.',
      weight: '6kg',
      ingredients: 'Chicken, Lamb, Brown Rice, Salmon Oil, Vitamins, Life Stage Minerals',
      rating: 4,
      reviews: 218,
      inStock: true,
      sku: 'FE-CHW-030'
    },
  ];

  constructor(
    private toastCtrl: ToastController,
    private modalCtrl: ModalController,
    private router: Router
  ) {}

  ngOnInit() {
    this.updateCartCount();
    this.loadFavorites();
    this.simulateLoading();
  }

  // Navigate to cart page
  goToCart() {
    this.router.navigate(['/cart']);
  }

  // Simulate initial loading
  simulateLoading() {
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
    }, 800);
  }

  // Filtered and sorted products
  get filteredProducts() {
    let filtered = this.products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           p.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.selectedCategory === 'All' || p.category === this.selectedCategory;
      const matchesFavorites = !this.showFavoritesOnly || this.isFavorite(p.id);
      return matchesSearch && matchesCategory && matchesFavorites;
    });

    return this.applySorting(filtered);
  }

  // Apply sorting to products
  applySorting(products: any[]) {
    const sorted = [...products];
    switch (this.currentSort) {
      case 'name-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating-desc':
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted;
    }
  }

  // Select category filter
  selectCategory(category: string) {
    this.selectedCategory = category;
    this.triggerHaptic();
  }

  // NEW: View product details in modal
  async viewProductDetails(product: any) {
    this.selectedProduct = product;
    this.showProductModal = true;
    this.triggerHaptic();
  }

  // NEW: Close product modal
  closeProductModal() {
    this.showProductModal = false;
    setTimeout(() => {
      this.selectedProduct = null;
    }, 300);
  }

  // NEW: Quick add to cart from modal
  async quickAddToCart(quantity: number = 1) {
    if (this.selectedProduct) {
      await this.addToCart(this.selectedProduct, undefined, quantity);
    }
  }

  async addToCart(product: any, event?: Event, quantity: number = 1) {
    if (event) {
      event.stopPropagation();
    }
    
    // Check if user is logged in
    const userEmail = this.getCurrentUserEmail();
    if (!userEmail) {
      const toast = await this.toastCtrl.create({
        message: 'Please login to add items to cart',
        duration: 2500,
        color: 'warning',
        position: 'bottom',
        icon: 'log-in-outline',
        buttons: [
          {
            text: 'Login',
            handler: () => {
              this.router.navigate(['/login']);
            }
          }
        ]
      });
      await toast.present();
      return;
    }
    
    // Get user-specific cart
    const cartKey = this.getUserCartKey();
    let cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    
    const existing = cart.find((item: any) => item.id === product.id);
    
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    // Save to user-specific cart
    localStorage.setItem(cartKey, JSON.stringify(cart));
    this.updateCartCount();
    this.triggerHaptic();

    const toast = await this.toastCtrl.create({
      message: `${product.name} ${quantity > 1 ? `(${quantity}x)` : ''} added to cart!`,
      duration: 2000,
      color: 'success',
      position: 'bottom',
      icon: 'checkmark-circle-outline',
      buttons: [
        {
          text: 'View Cart',
          handler: () => {
            this.router.navigate(['/cart']);
          }
        }
      ]
    });
    await toast.present();
  }

  // Update cart badge count
  updateCartCount() {
    const cartKey = this.getUserCartKey();
    const cart = JSON.parse(localStorage.getItem(cartKey) || '[]');
    this.cartCount = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
  }

  // Toggle between grid and list view
  toggleView(mode: 'grid' | 'list') {
    this.viewMode = mode;
    this.triggerHaptic();
  }

  // Toggle sort menu visibility
  toggleSortMenu() {
    this.showSortMenu = !this.showSortMenu;
  }

  // Apply sort option
  sortBy(sortType: string) {
    this.currentSort = sortType;
    this.showSortMenu = false;
    this.triggerHaptic();
  }

  // Toggle favorite status
  toggleFavorite(product: any, event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    
    const index = this.favorites.indexOf(product.id);
    if (index > -1) {
      this.favorites.splice(index, 1);
      this.showToast(`${product.name} removed from favorites`, 'heart-dislike-outline', 'medium');
    } else {
      this.favorites.push(product.id);
      this.showToast(`${product.name} added to favorites`, 'heart', 'danger');
    }
    
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
    this.triggerHaptic();
  }

  // Check if product is favorited
  isFavorite(productId: number): boolean {
    return this.favorites.includes(productId);
  }

  // Load favorites from localStorage
  loadFavorites() {
    const saved = localStorage.getItem('favorites');
    if (saved) {
      this.favorites = JSON.parse(saved);
    }
  }

  // Toggle favorites-only view
  toggleFavoritesView() {
    this.showFavoritesOnly = !this.showFavoritesOnly;
    this.triggerHaptic();
    
    if (this.showFavoritesOnly) {
      this.showToast('Showing favorites only', 'heart', 'danger');
    } else {
      this.showToast('Showing all products', 'grid-outline', 'primary');
    }
  }

  // Search handler
  onSearch() {
    console.log('Searching for:', this.searchTerm);
  }

  // Clear all filters
  clearFilters() {
    this.searchTerm = '';
    this.selectedCategory = 'All';
    this.showFavoritesOnly = false;
    this.currentSort = 'name-asc';
    this.triggerHaptic();
    this.showToast('Filters cleared', 'refresh-outline', 'success');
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

  // Get icon for category
  getCategoryIcon(category: string): string {
    const icons: { [key: string]: string } = {
      'All': 'grid-outline',
      'Puppy': 'heart-outline',
      'Adult': 'paw-outline',
      'Organic': 'leaf-outline',
      'Wet Food': 'water-outline',
      'Dry Food': 'nutrition-outline'
    };
    return icons[category] || 'cube-outline';
  }

  // Get color for category badge
  getCategoryColor(category: string): string {
    const colors: { [key: string]: string } = {
      'Puppy': 'danger',
      'Adult': 'primary',
      'Organic': 'success',
      'Wet Food': 'tertiary',
      'Dry Food': 'warning'
    };
    return colors[category] || 'medium';
  }

  // Show toast notification
  async showToast(message: string, icon?: string, color: string = 'success') {
    const toast = await this.toastCtrl.create({
      message,
      duration: 1500,
      color,
      icon,
      position: 'bottom'
    });
    await toast.present();
  }

  // Trigger haptic feedback
  triggerHaptic() {
    if ('vibrate' in navigator) {
      navigator.vibrate(10);
    }
  }
}