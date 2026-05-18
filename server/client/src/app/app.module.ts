import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HomeComponent } from './home/home.component';
import { HomePageComponent } from './home-page/home-page.component';

import { LayoutComponent } from './layout/layout.component';

import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';

import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { CarouselModule } from 'ngx-owl-carousel-o';

import { provideHttpClient } from '@angular/common/http';

import { ProductsComponent } from './pages/products/products.component';
import { CommonModule } from '@angular/common';
import { WishlistComponent } from './pages/wishlist/wishlist.component';
import { LoginComponent } from './pages/login/login.component';
import { FormsModule } from '@angular/forms';




@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HomePageComponent,
    LayoutComponent,
    HeaderComponent,
    FooterComponent,
    ProductsComponent,
    WishlistComponent,
    LoginComponent,
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    MatIconModule,
    MatButtonModule,
    CarouselModule,
    CommonModule,
    FormsModule,
  ],

  providers: [
    provideClientHydration(),
    provideAnimationsAsync(),
    provideHttpClient()
  ],

  bootstrap: [AppComponent]
})

export class AppModule { }