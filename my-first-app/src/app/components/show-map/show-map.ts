import { Component, computed, inject, input, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'show-map',
  templateUrl: './show-map.html',
  styleUrl: './show-map.css',
})
export class ShowMap {
  private readonly sanitizer = inject(DomSanitizer);

  // Координати можна передати ззовні, за замовчуванням це приклад
  readonly lat = input(50.4501);
  readonly lon = input(30.5234);

  protected readonly isVisible = signal(false);

  protected readonly mapUrl = computed(() => {
    const lat = this.lat();
    const lon = this.lon();
    const delta = 0.01;
    const bbox = [lon - delta, lat - delta / 2, lon + delta, lat + delta / 2].join(',');
    const url = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;

    // Angular блокує небезпечні URL в iframe, тому URL треба позначити як довірений
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  protected toggle(): void {
    this.isVisible.update((value) => !value);
  }
}