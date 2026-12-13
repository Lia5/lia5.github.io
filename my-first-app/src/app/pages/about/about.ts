import { Component } from '@angular/core';
import { ShowMap } from './../../components/show-map/show-map';

@Component({
  selector: 'app-about',
  imports: [ShowMap],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly companyName = 'Моя Компанія';
  protected readonly foundedYear = 2015;
  protected readonly description =
    'Ми розробляємо веб-застосунки та допомагаємо бізнесу виходити в онлайн.';
}
