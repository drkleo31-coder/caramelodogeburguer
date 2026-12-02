import { STORE_INFO } from '../data/menu';
import type { CartItem, CategoryId, MenuItem } from '../types/menu';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function filterMenuItems(
  items: MenuItem[],
  category: CategoryId | 'todos',
  searchQuery: string
): MenuItem[] {
  const normalizedQuery = normalizeText(searchQuery);

  return items.filter((item) => {
    const matchesCategory = category === 'todos' || item.categoryId === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = normalizeText(
      `${item.name} ${item.categoryLabel} ${item.description ?? ''} ${item.ingredients.join(' ')}`
    );
    return haystack.includes(normalizedQuery);
  });
}

export function buildCartItemKey(
  productId: string,
  removedIngredients: string[],
  notes: string
): string {
  const sortedRemoved = [...removedIngredients].map((s) => s.trim()).sort().join('|');
  const cleanNotes = notes.trim();
  return `${productId}::removed=[${sortedRemoved}]::notes=[${cleanNotes}]`;
}

export function addOrMergeCartItem(
  cart: CartItem[],
  newItem: Omit<CartItem, 'cartKey'>
): CartItem[] {
  const cleanRemoved = [...new Set(newItem.removedIngredients.map((i) => i.trim()).filter(Boolean))];
  const cleanNotes = newItem.notes.trim();
  const qty = Math.max(1, Math.floor(newItem.quantity));
  const cartKey = buildCartItemKey(newItem.productId, cleanRemoved, cleanNotes);

  const existingIndex = cart.findIndex((item) => item.cartKey === cartKey);
  if (existingIndex >= 0) {
    return cart.map((item, idx) =>
      idx === existingIndex ? { ...item, quantity: item.quantity + qty } : item
    );
  }

  return [
    ...cart,
    {
      ...newItem,
      removedIngredients: cleanRemoved,
      notes: cleanNotes,
      quantity: qty,
      cartKey,
    },
  ];
}

export function updateCartItemQuantity(
  cart: CartItem[],
  cartKey: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) =>
      item.cartKey === cartKey
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(cart: CartItem[], cartKey: string): CartItem[] {
  return cart.filter((item) => item.cartKey !== cartKey);
}

export function calculateCartTotals(cart: CartItem[]): {
  itemCount: number;
  subtotal: number;
} {
  return cart.reduce(
    (acc, item) => ({
      itemCount: acc.itemCount + item.quantity,
      subtotal: Number((acc.subtotal + item.unitPrice * item.quantity).toFixed(2)),
    }),
    { itemCount: 0, subtotal: 0 }
  );
}

export function buildWhatsAppOrderMessage(
  cart: CartItem[],
  customerNote = ''
): string {
  const { subtotal } = calculateCartTotals(cart);
  const lines: string[] = [
    `Olá, ${STORE_INFO.name}! Gostaria de fazer o seguinte pedido:`,
    '',
  ];

  cart.forEach((item, index) => {
    const lineTotal = item.unitPrice * item.quantity;
    lines.push(
      `${index + 1}. ${item.quantity}x ${item.name} — ${formatBRL(item.unitPrice)} cada (Subtotal: ${formatBRL(lineTotal)})`
    );
    if (item.removedIngredients.length > 0) {
      lines.push(`   • Retirar: ${item.removedIngredients.join(', ')}`);
    }
    if (item.notes.trim().length > 0) {
      lines.push(`   • Observações: ${item.notes.trim()}`);
    }
  });

  if (customerNote.trim().length > 0) {
    lines.push('');
    lines.push(`Observações gerais / Entrega: ${customerNote.trim()}`);
  }

  lines.push('');
  lines.push(`Total do pedido: ${formatBRL(subtotal)}`);
  lines.push('');
  lines.push('Aguardo a confirmação do atendimento.');

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  cart: CartItem[],
  customerNote = ''
): string {
  const message = buildWhatsAppOrderMessage(cart, customerNote);
  return `${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppInquiryUrl(productName?: string): string {
  const text = productName
    ? `Olá, ${STORE_INFO.name}! Gostaria de saber os detalhes e ingredientes de: ${productName}.`
    : `Olá, ${STORE_INFO.name}! Gostaria de fazer um pedido.`;
  return `${STORE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}
