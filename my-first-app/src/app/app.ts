import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserProfile } from './components/user-profile/user-profile';
import { UserCard } from './components/user-card/user-card';
import { HeaderSite } from './components/header-site/header-site';
import { ButtonShow } from './components/button-show/button-show';
import { OrderTracking } from './components/order-tracking/order-tracking';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserProfile, UserCard, HeaderSite, ButtonShow, OrderTracking],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-first-app');
}
