export interface Service {
  id: number;
  name: string;
  category: 'coiffure' | 'soin-cheveux' | 'epilation' | 'ongles' | 'autre';
  price: number;
  isFavorite?: boolean;
}
