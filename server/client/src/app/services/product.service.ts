
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class ProductService {

  search = new BehaviorSubject<string>('');

  apiUrl = 'http://localhost:5046/api/Products';

  constructor(private http: HttpClient) { }

  getProducts() {

    return this.http.get(this.apiUrl);

  }

}

