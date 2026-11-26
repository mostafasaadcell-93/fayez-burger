/* ============================================================
   FAYEZ BURGER — the menu
   Copied from their live delivery-app menu (screen recording, Nov 2026).
   Prices are in Lebanese pounds (LBP), exactly as listed there.
   - "unit": what the price is for ("small", "2 pieces"...)
   - "pop": marked Popular on their menu
   - "img": photo in assets/menu/ (their own product photos)
   - "off": shown as Not Available on their menu
   - "more": the app cut the description short; the visible part is kept,
     the last cut word is completed (e.g. "chedda…" → "cheddar").
   ============================================================ */
window.FAYEZ = {
  phone: '70 868 605',
  whatsapp: '96170868605',      // Fayez's delivery number (70 868 605). Orders open WhatsApp with the order typed out. Empty = demo mode.
  instagram: 'https://www.instagram.com/fayezburger/',
  tiktok: 'https://vm.tiktok.com/ZSdR1P28Y/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Fayez+Burger',
  hours: { open: 12, close: 24, closedDay: 3 },   // 12 PM – 12 AM, closed on Wednesday (0 = Sunday)

  cats: [
    { id: 'starters', name: 'Starters', ar: 'مقبلات', art: 'cheese-fries', line: 'Fries, cheese and the first bite.' },
    { id: 'sandwiches', name: 'Sandwiches', ar: 'ساندويشات', art: 'sandwich', line: 'Loaded subs. Two hands recommended.' },
    { id: 'burgers', name: 'Burgers', ar: 'برغر', art: 'chicken', line: 'Stacked, sauced and served hot.' },
    { id: 'pasta', name: 'Pasta', ar: 'باستا', art: 'pasta', line: 'Creamy, cheesy, impossible to resist.' },
    { id: 'platters', name: 'Platters', ar: 'أطباق', art: 'crispy-plate', line: 'Chicken, coleslaw, fries and sauces. A full plate.' },
    { id: 'dips', name: 'Dips & Sauces', ar: 'صوصات', art: 'dips', line: 'Including the house one: Sauce Fayez.' },
    { id: 'drinks', name: 'Beverages', ar: 'مشروبات', art: 'drinks', line: 'Ice cold.' },
  ],

  items: [
    /* ---------- STARTERS ---------- */
    { id: 'mushroom-fries', cat: 'starters', n: 'Mushroom Fries', d: 'fries, mushroom sauce, mushroom pieces and mozzarella cheese', p: 540000 },
    { id: 'french-fries', cat: 'starters', n: 'French Fries', d: 'served with cocktail sauce', p: 470000, unit: 'small', pop: 1 },
    { id: 'mozza-sticks', cat: 'starters', n: 'Mozzarella Sticks', d: '', p: 260000, sizes: [['2 pieces', 260000], ['5 pieces', 320000]] },
    { id: 'cheesy-fries', cat: 'starters', n: 'Cheesy Fries', d: 'mix of mozzarella cheese and cheddar with fries', p: 530000, unit: 'small', pop: 1 },
    { id: 'buffalo-fries', cat: 'starters', n: 'Buffalo Fries', d: 'fries, melted cheese, buffalo sauce and jalapeños', p: 530000, unit: 'small', art: 'cheese-fries' },

    /* ---------- SANDWICHES ---------- */
    { id: 'bazooka-sandwich', cat: 'sandwiches', n: 'Bazooka Sandwich', d: 'chicken breast, mayonnaise, corn, lettuce, pickles, sauce avocado and mozzarella cheese', p: 600000, more: 1 },
    { id: 'mushroom-sandwich', cat: 'sandwiches', n: 'Mushroom Sandwich', d: 'mayonnaise, chicken breast, corn, mushroom sauce, mushroom pieces, mozzarella', p: 550000, more: 1 },
    { id: 'chicken-sub', cat: 'sandwiches', n: 'Chicken Sub Sandwich', d: 'chicken breast, mayo, corn, pickles, lettuce, soy sauce and mozzarella cheese', p: 500000, pop: 1 },
    { id: 'chicken-mexican', cat: 'sandwiches', n: 'Chicken Mexican Sandwich', d: 'chicken breast, onions, bell pepper, tomatoes, jalapeños, buffalo sauce, mozzarella', p: 520000, more: 1 },
    { id: 'francisco', cat: 'sandwiches', n: 'Francisco Sandwich', d: 'chicken breast, soy sauce, mozzarella cheese, mayo, corn, pickles, lettuce and avocado sauce', p: 540000, more: 1 },
    { id: 'tawouk', cat: 'sandwiches', n: 'Tawouk Sandwich', d: 'tawouk, mayo, corn, pickles, lettuce and cocktail sauce', p: 530000 },
    { id: 'escalope-sandwich', cat: 'sandwiches', n: 'Escalope Sandwich', d: 'escalope, mayo, corn, pickles, lettuce, cocktail sauce, BBQ sauce, Fayez sauce', p: 530000, unit: '2 pieces', more: 1 },
    { id: 'crispy-sandwich', cat: 'sandwiches', n: 'Crispy Sandwich', d: 'crispy, mayo, corn, pickles, lettuce, cocktail sauce, BBQ sauce, Fayez sauce and cheddar', p: 530000, unit: '2 pieces', more: 1 },
    { id: 'fajita-sandwich', cat: 'sandwiches', n: 'Fajita Sandwich', d: 'chicken breast, corn, pickles, onions, bell pepper, mushrooms, fajita sauce, avocado sauce', p: 600000, pop: 1, img: 'fajita-sandwich', more: 1 },
    { id: 'pika-sandwich', cat: 'sandwiches', n: 'Pika Sandwich', d: 'chicken breast, mayo, corn, pickles, mushroom sauce, mushrooms, mozzarella', p: 560000, img: 'pika-sandwich', more: 1 },
    { id: 'bbq-sandwich', cat: 'sandwiches', n: 'BBQ Sandwich', d: 'chicken breast, caramelized onions, mushrooms, BBQ sauce, mozzarella cheese', p: 530000, img: 'bbq-sandwich', more: 1 },

    /* ---------- BURGERS ---------- */
    { id: 'bbq-burger', cat: 'burgers', n: 'BBQ Burger', d: 'mayo, corn, pickles, lettuce, caramelized onions and mushrooms, cocktail sauce, BBQ sauce', p: 700000, more: 1 },
    { id: 'mini-burger', cat: 'burgers', n: 'Mini Burger', d: 'chicken patty, fries and ketchup', p: 620000 },
    { id: 'smoke-house', cat: 'burgers', n: 'Smoke House Burger', d: 'mayonnaise, corn, pickles, lettuce, grilled onions, cocktail sauce, Fayez sauce, BBQ sauce', p: 680000, more: 1 },
    { id: 'uncle-burger', cat: 'burgers', n: 'Uncle Burger', d: 'mayonnaise, corn, pickles, lettuce, tomatoes, onions, jalapeños, Doritos chips', p: 700000, more: 1 },
    { id: 'classic-burger', cat: 'burgers', n: 'Classic Burger', d: 'your choice of beef or chicken patty, lettuce, corn, pickles, onions, bell pepper, tomatoes', p: 700000, img: 'classic-burger', more: 1 },
    { id: 'fajita-burger', cat: 'burgers', n: 'Fajita Burger', d: 'corn, pickles, onions, bell pepper, mushrooms, mozzarella cheese, fajita sauce', p: 690000, img: 'fajita-burger', more: 1 },
    { id: 'honey-mustard-burger', cat: 'burgers', n: 'Honey Mustard Burger', d: 'lettuce, corn, pickles, tomatoes, mayo and honey mustard sauce', p: 680000, img: 'honey-mustard-burger' },
    { id: 'mushroom-burger', cat: 'burgers', n: 'Mushroom Burger', d: 'your choice of chicken or beef patty, corn, mozzarella cheese, mayo, cocktail sauce', p: 680000, img: 'mushroom-burger', more: 1 },
    { id: 'buffalo-burger', cat: 'burgers', n: 'Buffalo Burger', d: 'your choice of chicken or beef patty, lettuce, corn, pickles, bell pepper, jalapeños, mayo', p: 700000, img: 'buffalo-burger', more: 1 },
    { id: 'bazooka-burger', cat: 'burgers', n: 'Bazooka Burger', d: 'double chicken breast, lettuce, corn, pickles, onions, mayo, tomatoes, bell pepper, mozzarella', p: 720000, img: 'bazooka-burger', more: 1 },
    { id: 'fayez-burger', cat: 'burgers', n: 'Fayez Burger', d: 'fried chicken, lettuce, corn, pickles, cocktail sauce, BBQ sauce, Fayez sauce and cheddar', p: 710000, unit: '3 pieces', img: 'fayez-burger', sig: 1, more: 1 },
    { id: 'crazy-burger', cat: 'burgers', n: 'Crazy Burger', d: 'crispy chicken, lettuce, corn, pickles, cocktail sauce, BBQ sauce, Fayez sauce and cheddar', p: 710000, unit: '4 pieces', img: 'crazy-burger', more: 1 },
    { id: 'bulldozer-burger', cat: 'burgers', n: 'Bulldozer Burger', d: 'zinger fried chicken breasts, mayo, corn, pickles, lettuce, cocktail sauce, Fayez sauce', p: 740000, unit: '2 pieces', img: 'bulldozer-burger', more: 1 },

    /* ---------- PASTA ---------- */
    { id: 'mushroom-pasta', cat: 'pasta', n: 'Mushroom Pasta', d: 'pasta, mushroom mix, mushrooms, chicken breast and mozzarella cheese', p: 850000 },
    { id: 'buffalo-pasta', cat: 'pasta', n: 'Buffalo Pasta', d: 'pasta, buffalo mix, minced beef and mozzarella cheese', p: 850000 },

    /* ---------- PLATTERS ---------- */
    { id: 'crispy-plate', cat: 'platters', n: 'Crispy Plate', d: 'crispy, coleslaw, fries and sauces', p: 920000 },
    { id: 'escalope-plate', cat: 'platters', n: 'Escalope Plate', d: 'escalope, coleslaw, fries and sauces', p: 920000 },
    { id: 'mushroom-plate', cat: 'platters', n: 'Mushroom Plate', d: 'grilled chicken breast, mushroom mix, mushrooms, coleslaw, fries and sauces', p: 930000, pop: 1, img: 'mushroom-plate' },
    { id: 'honey-plate', cat: 'platters', n: 'Honey Plate', d: 'grilled chicken breast, honey mustard sauce, coleslaw, fries and sauces', p: 920000, img: 'honey-plate' },
    { id: 'grilled-chicken-plate', cat: 'platters', n: 'Grilled Chicken Plate', d: 'grilled chicken breast, coleslaw, fries and sauces', p: 900000 },

    /* ---------- DIPS & SAUCES ---------- */
    { id: 'cheddar-cup', cat: 'dips', n: 'Cheddar Cup', d: 'cheddar sauce', p: 85000, dip: '#F2B53B' },
    { id: 'bbq-cup', cat: 'dips', n: 'BBQ Cup', d: 'BBQ sauce', p: 30000, dip: '#4A1D14' },
    { id: 'cocktail-cup', cat: 'dips', n: 'Cocktail Cup', d: 'cocktail sauce', p: 30000, dip: '#E9935F' },
    { id: 'fayez-cup', cat: 'dips', n: 'Sauce Fayez Cup', d: 'the house sauce', p: 30000, dip: '#E8C9B5', sig: 1 },
    { id: 'honey-mustard-cup', cat: 'dips', n: 'Honey Mustard Cup', d: 'honey mustard sauce', p: 30000, dip: '#E2A41F' },

    /* ---------- BEVERAGES ---------- */
    { id: 'soft-drinks', cat: 'drinks', n: 'Soft Drinks', d: 'Pepsi, Mirinda or 7UP', p: 120000, pop: 1, drink: ['#1B1F3B', '#F07A1A', '#2E8B3A'] },
    { id: 'water', cat: 'drinks', n: 'Water', d: '', p: 50000, unit: 'small', drink: ['#9FD3F2'] },
    { id: 'amp', cat: 'drinks', n: 'AMP Energy Drink', d: '', p: 10000, off: 1, drink: ['#3B4B9A'] },
    { id: 'lipton', cat: 'drinks', n: 'Lipton Ice Tea', d: '', p: 10000, off: 1, drink: ['#F2C230'] },
  ],
};
