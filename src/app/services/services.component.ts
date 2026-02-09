import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Service } from '../models/service.model';
import { ServiceService } from '../services/service.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent implements OnInit {
  services: Service[] = [];
  selectedCategory: string = 'all';

  constructor(private serviceService: ServiceService) {}

  ngOnInit(): void {
    this.serviceService.getServices().subscribe(services => {
      this.services = services;
    });
  }

  get filteredServices(): Service[] {
    if (this.selectedCategory === 'all') {
      return this.services;
    }
    return this.services.filter(s => s.category === this.selectedCategory);
  }

  toggleFavorite(service: Service): void {
    this.serviceService.toggleFavorite(service);
  }

  get categories() {
    return [
      { value: 'all', label: 'Tous les services' },
      { value: 'coiffure', label: 'Coiffure' },
      { value: 'soin-cheveux', label: 'Soins Cheveux' },
      { value: 'epilation', label: 'Épilation' },
      { value: 'ongles', label: 'Ongles' },
      { value: 'autre', label: 'Autre' }
    ];
  }
}
