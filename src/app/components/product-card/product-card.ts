import { Component, Input } from '@angular/core';
import { Train } from '../../core/models/trains-interface';
import { RouterModule } from '@angular/router';

@Component({
  imports: [RouterModule],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  @Input({ required: true }) train!: Train;
}
