import { Component, signal } from '@angular/core';
import { CustomCounterComponent } from './../../components/app-custom-counter/app-custom-counter';
import { UserProfile } from './../../components/user-profile/user-profile';
import { UserCard } from './../../components/user-card/user-card';
import { ButtonShow } from './../../components/button-show/button-show';
import { ButtonCustom } from './../../components/button-custom/button-custom';
import { OrderTracking } from './../../components/order-tracking/order-tracking';
import { Highlight } from './../../shared/directives/highlight';
import { OnlyDigits } from './../../shared/directives/only-digits';
import { TruncatePipe } from './../../shared/pipes/truncate-pipe';
import { MaskPipe } from './../../shared/pipes/mask-pipe';

@Component({
  selector: 'app-home',
  imports: [CustomCounterComponent, UserProfile, UserCard, ButtonShow, OrderTracking, Highlight, ButtonCustom, OnlyDigits, TruncatePipe, MaskPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  protected readonly title = signal('my-first-app');
  parentCount = signal(10);
  plainCount = 5; // звичайна змінна
  longDescription =
    'Angular пайпи дозволяють трансформувати дані прямо в шаблоні без зміни самих даних, і їх легко перевикористовувати в різних компонентах.';
}
