import { computed, inject } from '@angular/core';
import { Product } from './models/product';
import {
  patchState,
  signalMethod,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from '@ngrx/signals';
import { produce } from 'immer';
import { Toaster } from './services/toaster';
import { CartItem } from './models/cart';

export interface EcommerceState {
  products: Product[];
  category: string;
  wishlistItems: Product[];
  cartItems: CartItem[];
}

export const EcommerceStore = signalStore(
  {
    providedIn: 'root',
  },
  withState({
    products: [
      {
        id: 'p1',
        name: 'Wireless Noise-Canceling Headphones',
        description: 'Premium over-ear headphones with active noise cancellation.',
        price: 199.99,
        imageUrl: 'https://images.unsplash.com/photo-1615433366992-1586f3b8fca5',
        reviewCount: 342,
        inStock: true,
        category: 'Electronics',
      },
      {
        id: 'p2',
        name: 'Mechanical Gaming Keyboard',
        description: 'RGB mechanical keyboard with blue switches.',
        price: 129.5,
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
        reviewCount: 210,
        inStock: true,
        category: 'Electronics',
      },
      {
        id: 'p3',
        name: '4K Ultra HD Monitor',
        description: '27-inch UHD monitor with HDR support.',
        price: 329.99,
        imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf',
        reviewCount: 158,
        inStock: true,
        category: 'Electronics',
      },
      {
        id: 'p4',
        name: 'Smart Fitness Watch',
        description: 'Track heart rate, sleep, and workouts.',
        price: 149.99,
        imageUrl: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b',
        reviewCount: 275,
        inStock: true,
        category: 'Wearables',
      },
      {
        id: 'p5',
        name: 'Portable Bluetooth Speaker',
        description: 'Waterproof speaker with deep bass.',
        price: 89.0,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
        reviewCount: 134,
        inStock: true,
        category: 'Audio',
      },
      {
        id: 'p6',
        name: 'Gaming Mouse',
        description: 'High-precision mouse with customizable DPI.',
        price: 59.99,
        imageUrl: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04',
        reviewCount: 412,
        inStock: true,
        category: 'Electronics',
      },
      {
        id: 'p7',
        name: 'Laptop Backpack',
        description: 'Water-resistant backpack with USB charging port.',
        price: 49.99,
        imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
        reviewCount: 93,
        inStock: true,
        category: 'Accessories',
      },
      {
        id: 'p8',
        name: 'Ergonomic Office Chair',
        description: 'Comfortable chair with lumbar support.',
        price: 249.99,
        imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7',
        reviewCount: 86,
        inStock: false,
        category: 'Furniture',
      },
      {
        id: 'p9',
        name: 'Wireless Charging Pad',
        description: 'Fast charging pad for all Qi devices.',
        price: 29.99,
        imageUrl: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07',
        reviewCount: 190,
        inStock: true,
        category: 'Electronics',
      },
      {
        id: 'p10',
        name: 'Smart Home Camera',
        description: '1080p indoor security camera with night vision.',
        price: 79.99,
        imageUrl: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e',
        reviewCount: 122,
        inStock: true,
        category: 'Smart Home',
      },
      {
        id: 'p11',
        name: 'Electric Coffee Grinder',
        description: 'Stainless steel grinder with multiple settings.',
        price: 65.5,
        imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93',
        reviewCount: 74,
        inStock: true,
        category: 'Kitchen',
      },
      {
        id: 'p12',
        name: 'Professional DSLR Camera',
        description: 'High-resolution DSLR for photography.',
        price: 899.99,
        imageUrl: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd',
        reviewCount: 55,
        inStock: true,
        category: 'Photography',
      },
      {
        id: 'p13',
        name: 'Running Shoes',
        description: 'Lightweight breathable running shoes.',
        price: 110.0,
        imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
        reviewCount: 221,
        inStock: true,
        category: 'Sports',
      },
      {
        id: 'p14',
        name: 'Yoga Mat',
        description: 'Non-slip eco-friendly yoga mat.',
        price: 39.99,
        imageUrl: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5',
        reviewCount: 147,
        inStock: true,
        category: 'Fitness',
      },
      {
        id: 'p15',
        name: 'Stainless Steel Water Bottle',
        description: 'Keeps drinks cold for 24 hours.',
        price: 24.99,
        imageUrl: 'https://plus.unsplash.com/premium_photo-1678282075115-de1836c1393d',
        reviewCount: 98,
        inStock: true,
        category: 'Lifestyle',
      },
      {
        id: 'p16',
        name: 'LED Desk Lamp',
        description: 'Adjustable brightness desk lamp.',
        price: 45.0,
        imageUrl: 'https://images.unsplash.com/photo-1507477338202-487281e6c27e',
        reviewCount: 62,
        inStock: true,
        category: 'Home',
      },
      {
        id: 'p17',
        name: 'Wireless Earbuds',
        description: 'Compact earbuds with long battery life.',
        price: 99.99,
        imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df',
        reviewCount: 333,
        inStock: true,
        category: 'Audio',
      },
      {
        id: 'p18',
        name: 'Tablet Stand',
        description: 'Adjustable aluminum stand for tablets.',
        price: 19.99,
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
        reviewCount: 45,
        inStock: true,
        category: 'Accessories',
      },
      {
        id: 'p19',
        name: 'Smart LED Light Bulb',
        description: 'Wi-Fi enabled RGB smart bulb.',
        price: 14.99,
        imageUrl: 'https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d',
        reviewCount: 176,
        inStock: true,
        category: 'Smart Home',
      },
      {
        id: 'p20',
        name: 'External SSD 1TB',
        description: 'High-speed portable SSD storage.',
        price: 159.99,
        imageUrl: 'https://images.unsplash.com/photo-1580894908361-967195033215',
        reviewCount: 208,
        inStock: true,
        category: 'Storage',
      },
    ],
    category: 'all',
    wishlistItems: [],
    cartItems: [],
  } as EcommerceState),
  withComputed(({ category, products, wishlistItems, cartItems }) => ({
    filteredProducts: computed(() => {
      if (category().toLowerCase() === 'all') {
        return products();
      }

      return products().filter((p) => p.category.toLowerCase() == category().toLowerCase());
    }),
    wishlistCount: computed(() => wishlistItems().length),
    cartCount: computed(() => cartItems().reduce((acc, item) => acc + item.quantity, 0)),
  })),
  withMethods((store, toaster = inject(Toaster)) => ({
    setCategory: signalMethod<string>((category: string) => {
      patchState(store, { category });
    }),
    addToWishList: (product: Product) => {
      const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
        if (!draft.find((p) => p.id === product.id)) {
          draft.push(product);
        }
      });

      patchState(store, { wishlistItems: updatedWishlistItems });
      toaster.success('Product added to wishlist!');
    },
    removeFromWishlist: (product: Product) => {
      patchState(store, {
        wishlistItems: store.wishlistItems().filter((p) => p.id !== product.id),
      });

      toaster.success('Product removed from wishlist!');
    },
    clearWishlist: () => {
      patchState(store, { wishlistItems: [] });
    },

    addToCart: (product: Product, quantity: number = 1) => {
      const existingItemIndex = store.cartItems().findIndex((item) => item.product.id === product.id);

      const updatedCartItems = produce(store.cartItems(), (draft) => {
        if (existingItemIndex !== -1) {
          draft[existingItemIndex].quantity += quantity;
        } else {
          draft.push({ product, quantity });
        }
      });

      patchState(store, { cartItems: updatedCartItems });
      toaster.success(existingItemIndex !== -1 ? 'Quantity updated' : 'Product added to cart!');
    },

    setItemQuantity(params: { productId: string, quantity: number }) {
      const { productId, quantity } = params;
      const existingItemIndex = store.cartItems().findIndex((item) => item.product.id === productId);

      if (existingItemIndex !== -1) {
        const updatedCartItems = produce(store.cartItems(), (draft) => {
          draft[existingItemIndex].quantity = quantity;
        });

        patchState(store, { cartItems: updatedCartItems });
        toaster.success('Quantity updated');
      }
    },

    addAllWishlistToCart: () => {
      const updatedCartItems = produce(store.cartItems(), (draft) => {
        store.wishlistItems().forEach((product) => {
          draft.push({ product, quantity: 1 });
        });
      });

      patchState(store, { cartItems: updatedCartItems });
      toaster.success('All wishlist items added to cart!');
    },

    moveToWishlist: (product: Product) => {
      const updatedCartItems = produce(store.cartItems(), (draft) => {
        const itemIndex = draft.findIndex((item) => item.product.id === product.id);
        if (itemIndex !== -1) {
          draft.splice(itemIndex, 1);
        }
      });

      patchState(store, { cartItems: updatedCartItems });
      toaster.success('Product moved to wishlist!');
    },

    removeFromCart: (product: Product) => {
      const updatedCartItems = produce(store.cartItems(), (draft) => {
        const itemIndex = draft.findIndex((item) => item.product.id === product.id);
        if (itemIndex !== -1) {
          draft.splice(itemIndex, 1);
        }
      });

      patchState(store, { cartItems: updatedCartItems });
      toaster.success('Product removed from cart!');
    },
  })),
);
