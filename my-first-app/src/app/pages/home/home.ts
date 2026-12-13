import { Component, signal } from '@angular/core';
import { CustomCounterComponent } from './../../components/app-custom-counter/app-custom-counter';
import { UserProfile } from './../../components/user-profile/user-profile';
import { UserCard } from './../../components/user-card/user-card';
import { ButtonShow } from './../../components/button-show/button-show';
import { OrderTracking } from './../../components/order-tracking/order-tracking';

@Component({
  selector: 'app-home',
  imports: [CustomCounterComponent, UserProfile, UserCard, ButtonShow, OrderTracking],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  protected readonly title = signal('my-first-app');
  parentCount = signal(10);
  plainCount = 5; // звичайна змінна
}
