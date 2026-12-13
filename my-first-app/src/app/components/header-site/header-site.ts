import { RouterLink, RouterLinkActive } from '@angular/router';
import { Component } from '@angular/core';
import { User } from './../../models/user';

@Component({
  selector: 'header-site',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header-site.html',
  styleUrl: './header-site.css',
})
export class HeaderSite implements User {
  username = 'Олексій';
  role = 'Frontend Developer';
  avatarUrl = 'https://angular.dev';
  isLoggedIn = true;

  protected readonly placeholderUrl = 'avatar-placeholder.svg';

  // Якщо avatarUrl не завантажився як зображення — показуємо плейсхолдер
  protected onAvatarError(event: Event): void {
    const element = event.target as HTMLImageElement;
    if (!element.src.endsWith(this.placeholderUrl)) {
      element.src = this.placeholderUrl;
    }

    console.warn('Не вдалося завантажити зображення:', this.avatarUrl);
  }

  protected login(): void {
    this.isLoggedIn = true;
    console.log('Користувач увійшов. isLoggedIn:', this.isLoggedIn);
  }

  protected register(): void {
    this.isLoggedIn = true;
    console.log('Тут буде реєстрація. isLoggedIn:', this.isLoggedIn);
  }

  protected logout(): void {
    this.isLoggedIn = false;
    console.log('Користувач вийшов. isLoggedIn:', this.isLoggedIn);
  }
}
