export const categories = [
  { name: 'Birthday', icon: '🎂', color: 'peach' }, { name: 'For Her', icon: '🌷', color: 'rose' },
  { name: 'For Him', icon: '🎁', color: 'blue' }, { name: 'Home & Living', icon: '🏡', color: 'lavender' },
  { name: 'Self Care', icon: '🧴', color: 'mint' }, { name: 'Stationery', icon: '✒️', color: 'yellow' }
];
export const products = [
  { id: 1, name: 'Sunshine Self-Care Box', category: 'Self Care', price: 36, oldPrice: 48, rating: 4.9, reviews: 124, emoji: '🧺', tone: 'cream', tag: 'Bestseller' },
  { id: 2, name: 'Wildflower Ceramic Mug', category: 'Home & Living', price: 18, oldPrice: 24, rating: 4.8, reviews: 89, emoji: '☕', tone: 'rose', tag: '20% off' },
  { id: 3, name: 'The Cozy Reading Kit', category: 'For Her', price: 42, oldPrice: 55, rating: 4.7, reviews: 76, emoji: '📚', tone: 'lavender', tag: 'New' },
  { id: 4, name: 'Pocket Adventure Journal', category: 'Stationery', price: 16, oldPrice: 20, rating: 4.9, reviews: 54, emoji: '📓', tone: 'blue', tag: 'Popular' },
  { id: 5, name: 'Little Celebration Candle', category: 'Birthday', price: 22, oldPrice: 28, rating: 4.6, reviews: 61, emoji: '🕯️', tone: 'peach', tag: 'Gift pick' },
  { id: 6, name: 'Desk Daydream Planter', category: 'For Him', price: 28, oldPrice: 35, rating: 4.8, reviews: 43, emoji: '🌵', tone: 'mint', tag: 'New' },
  { id: 7, name: 'Weekend Wanderer Tote', category: 'For Her', price: 31, oldPrice: 39, rating: 4.5, reviews: 39, emoji: '👜', tone: 'yellow', tag: '15% off' },
  { id: 8, name: 'Good Vibes Tea Set', category: 'Home & Living', price: 34, oldPrice: 44, rating: 4.9, reviews: 92, emoji: '🫖', tone: 'cream', tag: 'Bestseller' }
];
export const orders = [
  { id: 'LJ-1048', date: 'August 08, 2026', status: 'Delivered', total: 58, items: [{ name: 'Wildflower Ceramic Mug', emoji: '☕', quantity: 1 }, { name: 'Pocket Adventure Journal', emoji: '📓', quantity: 1 }] },
  { id: 'LJ-1031', date: 'July 21, 2026', status: 'Delivered', total: 42, items: [{ name: 'The Cozy Reading Kit', emoji: '📚', quantity: 1 }] },
  { id: 'LJ-1019', date: 'July 04, 2026', status: 'In transit', total: 36, items: [{ name: 'Sunshine Self-Care Box', emoji: '🧺', quantity: 1 }] }
];
export const profile = { name: 'Maya Patel', email: 'maya@example.com', phone: '+1 (415) 555-0182', birthday: 'September 18', address: '220 Market Street, San Francisco, CA 94105' };