// Shared product data — single source of truth across pages
export interface Product {
  id: string;
  name: string;
  nameVi: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  bg: string;
  emoji: string;
  tag?: string;
  description: string;
  popular?: boolean;
}

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Cà phê sữa đá', nameVi: 'Cà phê sữa đá', category: 'Coffee', price: 45000, rating: 4.8, reviews: 312, bg: '#FCDCBB', emoji: '☕', tag: 'Hot', description: 'Cà phê phin truyền thống pha với sữa đặc và đá. Đậm vị, ngọt vừa, thơm mùi rang xay đặc trưng.', popular: true },
  { id: '2', name: 'Matcha Latte', nameVi: 'Matcha Latte', category: 'Matcha', price: 65000, rating: 4.9, reviews: 248, bg: '#C4DCCA', emoji: '🍵', tag: 'New', description: 'Bột matcha Nhật Bản pha với sữa tươi kem. Vị đắng nhẹ, bùi béo, màu xanh tự nhiên thanh mát.', popular: true },
  { id: '3', name: 'Trà đào cam sả', nameVi: 'Trà đào cam sả', category: 'Tea', price: 55000, rating: 4.7, reviews: 194, bg: '#F9C490', emoji: '🍑', tag: '🔥', description: 'Trà xanh pha lạnh với đào tươi, cam và sả. Hương thơm tự nhiên, thanh mát, không hóa chất.', popular: true },
  { id: '4', name: 'Caramel Macchiato', nameVi: 'Caramel Macchiato', category: 'Coffee', price: 65000, rating: 4.6, reviews: 167, bg: '#FEEEDD', emoji: '☕', description: 'Espresso đổ ngược qua lớp sữa tươi đánh bông, phủ caramel thủ công. Ngọt, béo, thơm.' },
  { id: '5', name: 'Cold Brew', nameVi: 'Cold Brew', category: 'Coffee', price: 55000, rating: 4.8, reviews: 203, bg: '#E2EEE4', emoji: '🧊', description: 'Cà phê ngâm lạnh 12 giờ. Vị đậm, ít chua, ít cắn, uống đá lạnh cực kỳ sảng khoái.' },
  { id: '6', name: 'Bạc xỉu đá', nameVi: 'Bạc xỉu đá', category: 'Coffee', price: 40000, rating: 4.5, reviews: 145, bg: '#F5F4F1', emoji: '🥛', tag: 'Classic', description: 'Cà phê sữa phiên bản nhẹ hơn, nhiều sữa hơn. Thích hợp cho người mới uống cà phê.' },
  { id: '7', name: 'Yakult Dâu', nameVi: 'Yakult Dâu', category: 'Juice', price: 40000, rating: 4.4, reviews: 128, bg: '#FEEEDD', emoji: '🍓', description: 'Yakult lắc lạnh với siro dâu tươi. Ngọt chua thanh mát, bổ dưỡng.' },
  { id: '8', name: 'Trà sữa trân châu', nameVi: 'Trà sữa trân châu', category: 'Tea', price: 55000, rating: 4.7, reviews: 289, bg: '#D9D6CE', emoji: '🧋', tag: 'Popular', description: 'Trà sữa Đài Loan cổ điển với trân châu đen dai ngọt. Độ ngọt và kem điều chỉnh theo yêu cầu.' },
];

export const CATEGORIES = [
  { id: 'all', label: 'All', emoji: '✨' },
  { id: 'Coffee', label: 'Coffee', emoji: '☕' },
  { id: 'Matcha', label: 'Matcha', emoji: '🍵' },
  { id: 'Tea', label: 'Tea', emoji: '🫖' },
  { id: 'Juice', label: 'Juice', emoji: '🍊' },
];

export const formatPrice = (p: number) =>
  '₫ ' + p.toLocaleString('vi-VN');
