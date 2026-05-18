
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {

  wishlistItems: any[] = [];

  constructor() { }

  addToWishlist(product: any) {
    this.wishlistItems.push(product);
  }

  getWishlist() {
    return this.wishlistItems;
  }

  removeItem(index: number) {
    this.wishlistItems.splice(index, 1);
  }

}

