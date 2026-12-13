import { Component } from '@angular/core';

@Component({
  selector: 'button-show',
  imports: [],
  templateUrl: './button-show.html',
  styleUrl: './button-show.css',
})
export class ButtonShow {
  protected showDetails = false;

  protected toggle(): void {
    this.showDetails = !this.showDetails;
  }
}
