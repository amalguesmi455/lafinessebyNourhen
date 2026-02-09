import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service } from '../models/service.model';
import { ServiceService } from '../services/service.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent implements OnInit {
  favorites: Service[] = [];

  constructor(private serviceService: ServiceService) {}

  ngOnInit(): void {
    this.serviceService.getFavorites().subscribe(favorites => {
      this.favorites = favorites;
    });
  }

  toggleFavorite(service: Service): void {
    this.serviceService.toggleFavorite(service);
  }

  getTotalPrice(): number {
    return this.favorites.reduce((sum, service) => sum + service.price, 0);
  }
}
