export type CategoryId =
  | 'x-frango'
  | 'contra-file'
  | 'hot-dog'
  | 'burguer-angus'
  | 'caramelo-especial'
  | 'misto'
  | 'dog-doce'
  | 'combos-outros';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  tagline: string;
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: CategoryId;
  categoryLabel: string;
  price: number;
  description: string | null;
  ingredients: string[];
  hasConfirmedDescription: boolean;
  imageUrl: string | null;
  imageFocusClass?: string;
  imageAlt: string;
  highlightNote?: string;
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  categoryLabel: string;
  unitPrice: number;
  quantity: number;
  removedIngredients: string[];
  notes: string;
  hasConfirmedDescription: boolean;
}
