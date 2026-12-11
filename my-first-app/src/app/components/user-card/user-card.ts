import { Component } from '@angular/core';
import { User } from './../../models/user';

@Component({
  selector: 'user-card',
  templateUrl: './user-card.html',
  styleUrl: './user-card.css',
})
export class UserCard implements User {
  username = 'Олексій';
  role = 'Frontend Developer';
  avatarUrl = 'https://angular.dev';
  isOnline = true;
  skillsCount = 5;

  protected readonly placeholderUrl = 'avatar-placeholder.svg';

  // Якщо avatarUrl не завантажився як зображення — показуємо плейсхолдер
  protected onAvatarError(event: Event): void {
    const element = event.target as HTMLImageElement;
    if (!element.src.endsWith(this.placeholderUrl)) {
      element.src = this.placeholderUrl;
    }

    console.warn('Не вдалося завантажити зображення:', this.avatarUrl);
  }
}
