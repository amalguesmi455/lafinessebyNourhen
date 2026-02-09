import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Service } from '../models/service.model';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  private services: Service[] = [
    // COIFFURE
    { id: 1, name: 'Coupe Femme', category: 'coiffure', price: 25, isFavorite: false },
    { id: 2, name: 'Coupe Homme', category: 'coiffure', price: 20, isFavorite: false },
    { id: 3, name: 'Coupe Enfant', category: 'coiffure', price: 15, isFavorite: false },
    { id: 4, name: 'Coupe + Brushing', category: 'coiffure', price: 40, isFavorite: false },
    { id: 5, name: 'Dégradé Progressif', category: 'coiffure', price: 30, isFavorite: false },
    { id: 6, name: 'Lissage Brésilien', category: 'coiffure', price: 80, isFavorite: false },
    { id: 7, name: 'Permanente', category: 'coiffure', price: 70, isFavorite: false },
    { id: 8, name: 'Coloration', category: 'coiffure', price: 50, isFavorite: false },
    { id: 9, name: 'Balayage', category: 'coiffure', price: 60, isFavorite: false },
    { id: 10, name: 'Ombré Hair', category: 'coiffure', price: 65, isFavorite: false },
    { id: 11, name: 'Teinture Racines', category: 'coiffure', price: 35, isFavorite: false },
    { id: 12, name: 'Mèches Fines', category: 'coiffure', price: 45, isFavorite: false },
    { id: 13, name: 'Coloration + Coupe', category: 'coiffure', price: 75, isFavorite: false },

    // SOIN CHEVEUX
    { id: 14, name: 'Soin Hydratant', category: 'soin-cheveux', price: 30, isFavorite: false },
    { id: 15, name: 'Soin Protéine', category: 'soin-cheveux', price: 35, isFavorite: false },
    { id: 16, name: 'Soin Kératine', category: 'soin-cheveux', price: 40, isFavorite: false },
    { id: 17, name: 'Masque Capillaire', category: 'soin-cheveux', price: 25, isFavorite: false },
    { id: 18, name: 'Soin Réparateur', category: 'soin-cheveux', price: 30, isFavorite: false },
    { id: 19, name: 'Soin Anti-Casse', category: 'soin-cheveux', price: 28, isFavorite: false },
    { id: 20, name: 'Traitement Antipelliculaire', category: 'soin-cheveux', price: 32, isFavorite: false },
    { id: 21, name: 'Soin Boucles', category: 'soin-cheveux', price: 35, isFavorite: false },
    { id: 22, name: 'Soin Cuir Chevelu', category: 'soin-cheveux', price: 25, isFavorite: false },
    { id: 23, name: 'Soin Cheveux Gras', category: 'soin-cheveux', price: 25, isFavorite: false },
    { id: 24, name: 'Spa Capillaire', category: 'soin-cheveux', price: 50, isFavorite: false },
    { id: 25, name: 'Soin Premium Maison', category: 'soin-cheveux', price: 20, isFavorite: false },

    // EPILATION
    { id: 26, name: 'Épilation Jambes Complètes', category: 'epilation', price: 35, isFavorite: false },
    { id: 27, name: 'Épilation Demi-Jambes', category: 'epilation', price: 20, isFavorite: false },
    { id: 28, name: 'Épilation Cuisses', category: 'epilation', price: 18, isFavorite: false },
    { id: 29, name: 'Épilation Mollets', category: 'epilation', price: 15, isFavorite: false },
    { id: 30, name: 'Épilation Aisselles', category: 'epilation', price: 10, isFavorite: false },
    { id: 31, name: 'Épilation Bikini Simple', category: 'epilation', price: 15, isFavorite: false },
    { id: 32, name: 'Épilation Bikini Intégral', category: 'epilation', price: 25, isFavorite: false },
    { id: 33, name: 'Épilation Bras Complets', category: 'epilation', price: 18, isFavorite: false },
    { id: 34, name: 'Épilation Avant-Bras', category: 'epilation', price: 12, isFavorite: false },
    { id: 35, name: 'Épilation Visage (sourcils)', category: 'epilation', price: 8, isFavorite: false },
    { id: 36, name: 'Épilation Visage (lèvres)', category: 'epilation', price: 8, isFavorite: false },
    { id: 37, name: 'Épilation Visage (menton)', category: 'epilation', price: 8, isFavorite: false },
    { id: 38, name: 'Épilation Dos', category: 'epilation', price: 25, isFavorite: false },

    // ONGLES
    { id: 39, name: 'Manucure Simple', category: 'ongles', price: 20, isFavorite: false },
    { id: 40, name: 'Manucure + Vernis', category: 'ongles', price: 25, isFavorite: false },
    { id: 41, name: 'Manucure + Pose Vernis Semi-permanent', category: 'ongles', price: 35, isFavorite: false },
    { id: 42, name: 'Pose Vernis Semi-permanent', category: 'ongles', price: 25, isFavorite: false },
    { id: 43, name: 'Pose Faux Ongles', category: 'ongles', price: 40, isFavorite: false },
    { id: 44, name: 'Manucure Française', category: 'ongles', price: 30, isFavorite: false },
    { id: 45, name: 'Décoration Ongles', category: 'ongles', price: 20, isFavorite: false },
    { id: 46, name: 'Pédicure Simple', category: 'ongles', price: 25, isFavorite: false },
    { id: 47, name: 'Pédicure + Vernis', category: 'ongles', price: 30, isFavorite: false },
    { id: 48, name: 'Pédicure + Semi-permanent', category: 'ongles', price: 40, isFavorite: false },
    { id: 49, name: 'Renforcement Ongles', category: 'ongles', price: 35, isFavorite: false },
    { id: 50, name: 'Réparation Ongles Cassés', category: 'ongles', price: 15, isFavorite: false },
    { id: 51, name: 'Soin des Pieds Complet', category: 'ongles', price: 45, isFavorite: false },

    // AUTRE
    { id: 52, name: 'Maquillage', category: 'autre', price: 40, isFavorite: false },
    { id: 53, name: 'Maquillage Mariage', category: 'autre', price: 70, isFavorite: false },
    { id: 54, name: 'Maquillage Soirée', category: 'autre', price: 50, isFavorite: false },
    { id: 55, name: 'Tatouage Sourcils', category: 'autre', price: 100, isFavorite: false },
    { id: 56, name: 'Tatouage Eyeliner', category: 'autre', price: 80, isFavorite: false },
    { id: 57, name: 'Tatouage Contour Lèvres', category: 'autre', price: 80, isFavorite: false },
    { id: 58, name: 'Massage Visage', category: 'autre', price: 35, isFavorite: false },
    { id: 59, name: 'Massage Corps', category: 'autre', price: 50, isFavorite: false },
    { id: 60, name: 'Nettoyage Peau', category: 'autre', price: 30, isFavorite: false },
    { id: 61, name: 'Soin Anti-Âge', category: 'autre', price: 45, isFavorite: false },
    { id: 62, name: 'Facial Complet', category: 'autre', price: 60, isFavorite: false }
  ];

  private favorites$ = new BehaviorSubject<Service[]>([]);
  private allServices$ = new BehaviorSubject<Service[]>(this.services);

  constructor() {
    this.loadFavorites();
  }

  getServices(): Observable<Service[]> {
    return this.allServices$.asObservable();
  }

  getServicesByCategory(category: string): Service[] {
    return this.services.filter(s => s.category === category);
  }

  getFavorites(): Observable<Service[]> {
    return this.favorites$.asObservable();
  }

  toggleFavorite(service: Service): void {
    const serviceToUpdate = this.services.find(s => s.id === service.id);
    if (serviceToUpdate) {
      serviceToUpdate.isFavorite = !serviceToUpdate.isFavorite;
      this.updateFavorites();
      this.saveFavorites();
    }
  }

  private updateFavorites(): void {
    const favorites = this.services.filter(s => s.isFavorite);
    this.favorites$.next(favorites);
  }

  private saveFavorites(): void {
    const favoriteIds = this.services
      .filter(s => s.isFavorite)
      .map(s => s.id);
    localStorage.setItem('favorites', JSON.stringify(favoriteIds));
  }

  private loadFavorites(): void {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      const favoriteIds: number[] = JSON.parse(savedFavorites);
      favoriteIds.forEach(id => {
        const service = this.services.find(s => s.id === id);
        if (service) {
          service.isFavorite = true;
        }
      });
      this.updateFavorites();
    }
  }
}
