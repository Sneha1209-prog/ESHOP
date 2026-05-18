
import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})

export class ProductsComponent implements OnInit {

  products: any[] = [];

  allProducts: any[] = [];

  displayCount: number = 10;

  constructor(
    private productService: ProductService,
    private wishlistService: WishlistService
  ) {}

  ngOnInit(): void {

    // GET PRODUCTS

    this.productService.getProducts()
    .subscribe((res: any) => {

      this.products = res;

      this.allProducts = res;

    });

    // SEARCH

    this.productService.search.subscribe((searchText: string) => {

      if(searchText === ''){

        this.products = this.allProducts;

      }

      else{

        this.products = this.allProducts.filter((product: any) =>
          product.name.toLowerCase().includes(searchText.toLowerCase())
        );

      }

    });

  }

  // ADD TO WISHLIST

  addToWishlist(product: any) {

    this.wishlistService.addToWishlist(product);

    alert('Added To Wishlist ❤️');

  }

  // BRAND FILTER

  filterByBrand(brand: string){

    this.products = this.allProducts.filter(product =>
      product.name.toLowerCase().includes(brand.toLowerCase())
    );

  }

  // CATEGORY FILTER

  filterByCategory(category: string){

    this.products = this.allProducts.filter(product =>
      product.description.toLowerCase().includes(category.toLowerCase())
    );

  }

  // PRICE FILTER

  filterByPrice(event: any){

    const value = event.target.value;

    this.products = this.allProducts.filter(product =>
      product.price <= value
    );

  }

  // SHOW PRODUCTS COUNT

  changeDisplayCount(event: any){

    this.displayCount = event.target.value;

  }

  // SORT PRODUCTS

  sortProducts(event: any){

    const value = event.target.value;

    if(value === 'lowToHigh'){

      this.products.sort((a, b) => a.price - b.price);

    }

    else if(value === 'highToLow'){

      this.products.sort((a, b) => b.price - a.price);

    }

  }

  // SHOW ALL PRODUCTS

  showAllProducts(){

    this.products = this.allProducts;

  }

}

