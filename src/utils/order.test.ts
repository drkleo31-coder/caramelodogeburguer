import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS, CATEGORIES } from '../data/menu';
import {
  formatBRL,
  filterMenuItems,
  addOrMergeCartItem,
  updateCartItemQuantity,
  removeCartItem,
  calculateCartTotals,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  buildWhatsAppInquiryUrl,
} from './order';
import type { CartItem } from '../types/menu';

test('catalog preserves all 39 products across 8 categories with exact prices', () => {
  assert.equal(CATEGORIES.length, 8);
  assert.equal(MENU_ITEMS.length, 39);

  const byName = new Map(MENU_ITEMS.map((item) => [item.name, item]));
  assert.equal(byName.get('X-Frango')?.price, 22.0);
  assert.equal(byName.get('X-Tudo Frango')?.price, 42.0);
  assert.equal(byName.get('Contra Tudo')?.price, 73.0);
  assert.equal(byName.get('Hot Dog Duplo')?.price, 19.0);
  assert.equal(byName.get('X-Bacon Egg')?.price, 33.0);
  assert.equal(byName.get('Caramelo Carne')?.price, 31.5);
  assert.equal(byName.get('Caramelo Frango')?.price, 31.5);
  assert.equal(byName.get('Misto Quente')?.price, 22.0);
  assert.equal(byName.get('Dog Ninho Creme de Avelã')?.price, 36.0);
  assert.equal(byName.get('Combo Caramelo')?.price, 74.9);
  assert.equal(byName.get('Combo Dog Duplo Batata e Calabresa')?.price, 29.9);
  assert.equal(byName.get('Hot Dog Coreano')?.price, 10.0);

  const unconfirmedNames = [
    'Dog Romeu e Julieta',
    'Combo 2 X-Salada Batata',
    'Combo Caramelo',
    'Combo Dog Duplo Batata e Calabresa',
    'Hot Dog Coreano',
  ];

  for (const name of unconfirmedNames) {
    const item = byName.get(name);
    assert.ok(item, `Missing item: ${name}`);
    assert.equal(item.hasConfirmedDescription, false);
    assert.equal(item.ingredients.length, 0);
    assert.equal(item.description, null);
  }
});

test('formatBRL formats Brazilian currency accurately', () => {
  assert.match(formatBRL(31.5), /R\$\s*31,50/);
  assert.match(formatBRL(74.9), /R\$\s*74,90/);
});

test('filterMenuItems filters by category and accent-insensitive query', () => {
  const allBurgers = filterMenuItems(MENU_ITEMS, 'burguer-angus', '');
  assert.equal(allBurgers.length, 6);

  const searchResult = filterMenuItems(MENU_ITEMS, 'todos', 'avela');
  assert.equal(searchResult.length, 2);
});

test('cart preserves customizations separately and merges identical customizations', () => {
  let cart: CartItem[] = [];

  cart = addOrMergeCartItem(cart, {
    productId: 'x-bacon-egg',
    name: 'X-Bacon Egg',
    categoryLabel: 'Burguer Angus',
    unitPrice: 33.0,
    quantity: 1,
    removedIngredients: ['Tomate', 'Bacon'],
    notes: 'Ponto bem passado',
    hasConfirmedDescription: true,
  });

  // Same customization (different ingredient order) should merge
  cart = addOrMergeCartItem(cart, {
    productId: 'x-bacon-egg',
    name: 'X-Bacon Egg',
    categoryLabel: 'Burguer Angus',
    unitPrice: 33.0,
    quantity: 1,
    removedIngredients: ['Bacon', 'Tomate'],
    notes: 'Ponto bem passado',
    hasConfirmedDescription: true,
  });

  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  // Different customization must stay as separate line item
  cart = addOrMergeCartItem(cart, {
    productId: 'x-bacon-egg',
    name: 'X-Bacon Egg',
    categoryLabel: 'Burguer Angus',
    unitPrice: 33.0,
    quantity: 1,
    removedIngredients: [],
    notes: '',
    hasConfirmedDescription: true,
  });

  assert.equal(cart.length, 2);
  const totals = calculateCartTotals(cart);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.subtotal, 99.0);

  // Decrementing quantity to 0 removes item
  cart = updateCartItemQuantity(cart, cart[1].cartKey, -1);
  assert.equal(cart.length, 1);

  cart = removeCartItem(cart, cart[0].cartKey);
  assert.equal(cart.length, 0);
});

test('WhatsApp message contains items, prices, removed ingredients, notes, and total without claiming prior confirmation', () => {
  let cart: CartItem[] = [];
  cart = addOrMergeCartItem(cart, {
    productId: 'x-bacon-egg',
    name: 'X-Bacon Egg',
    categoryLabel: 'Burguer Angus',
    unitPrice: 33.0,
    quantity: 2,
    removedIngredients: ['Bacon', 'Tomate'],
    notes: 'Maionese à parte',
    hasConfirmedDescription: true,
  });
  cart = addOrMergeCartItem(cart, {
    productId: 'caramelo-carne',
    name: 'Caramelo Carne',
    categoryLabel: 'Caramelo Especial',
    unitPrice: 31.5,
    quantity: 1,
    removedIngredients: [],
    notes: '',
    hasConfirmedDescription: true,
  });

  const message = buildWhatsAppOrderMessage(cart, 'Entregar no portão');
  assert.match(message, /2x X-Bacon Egg/);
  assert.match(message, /Retirar: Bacon, Tomate/);
  assert.match(message, /Observações: Maionese à parte/);
  assert.match(message, /1x Caramelo Carne/);
  assert.match(message, /Entregar no portão/);
  assert.match(message, /Total do pedido: R\$\s*97,50/);
  assert.doesNotMatch(message, /pedido confirmado/i);

  const url = buildWhatsAppOrderUrl(cart);
  assert.ok(url.startsWith('https://wa.me/5519998442256?text='));

  const inquiry = buildWhatsAppInquiryUrl('Combo Caramelo');
  assert.ok(inquiry.startsWith('https://wa.me/5519998442256?text='));
  assert.ok(decodeURIComponent(inquiry).includes('Combo Caramelo'));
});
