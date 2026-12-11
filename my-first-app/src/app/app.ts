import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserProfile } from './components/user-profile/user-profile';
import { UserCard } from './components/user-card/user-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserProfile, UserCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-first-app');
}
