import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: 'input[appOnlyDigits]',
})
export class OnlyDigits {
  private readonly el = inject<ElementRef<HTMLInputElement>>(ElementRef);

  @HostListener('input')
  onInput(): void {
    const input = this.el.nativeElement;
    const cleaned = input.value.replace(/\D/g, '');

    if (input.value !== cleaned) {
      input.value = cleaned;
      // Повідомляємо Angular (форми, ngModel) про зміну значення
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }
}