
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  apiUrl = 'http://localhost:5046/api/Auth';

  constructor(private http: HttpClient) { }

  // REGISTER

  register(data: any){

    return this.http.post(
      `${this.apiUrl}/register`,
      data
    );

  }

  // LOGIN

  login(data: any){

    return this.http.post(
      `${this.apiUrl}/login`,
      data
    );

  }

}

