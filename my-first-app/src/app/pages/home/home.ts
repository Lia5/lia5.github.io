import { Component, signal } from '@angular/core';
import { UserProfile } from './../../components/user-profile/user-profile';
import { UserCard } from './../../components/user-card/user-card';
import { ButtonShow } from './../../components/button-show/button-show';
import { OrderTracking } from './../../components/order-tracking/order-tracking';

@Component({
  selector: 'app-home',
  imports: [UserProfile, UserCard, ButtonShow, OrderTracking],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  protected readonly title = signal('my-first-app');
}
