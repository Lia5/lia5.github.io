import { Component } from '@angular/core';
import { TooltipDirective } from '../../shared/directives/tooltip.directive';
import { RippleEffect } from '../../shared/directives/ripple-effect.directive';

@Component({
  selector: 'button-custom',
  imports: [],
  template: `<ng-content></ng-content>`,
  styleUrl: './button-custom.css',
  hostDirectives: [
    {
      directive: TooltipDirective,
      inputs: ['tooltipText: hint'], // Прокидання з аліасом
    },
    RippleEffect, // Просте підключення без параметрів
  ],
})
export class ButtonCustom {}