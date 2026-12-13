import { Component, model } from '@angular/core';

@Component({
  selector: 'app-custom-counter',
  imports: [],
  template: `<div>
     <p>Поточне значення: {{ count() }}</p>
     <button (click)="increment()">Збільшити (+1)</button>
   </div> `,
  styleUrl: './app-custom-counter.css',
})
export class CustomCounterComponent {
  count = model<number>(0);
 increment() {
   // Оновлюємо значення сигналу. Батьківський компонент автоматично дізнається про зміни!
   this.count.update(value => value + 1);
 }
}
