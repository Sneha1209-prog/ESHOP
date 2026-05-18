import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})

export class HeaderComponent {

  constructor(private productService: ProductService) {}

  
searchProduct(event: any){

  const value = event.target.value;

  // IF EMPTY

  if(value.trim() === ''){

    this.productService.search.next('all');

  }

  // SEARCH VALUE

  else{

    this.productService.search.next(value);

  }

}



}
