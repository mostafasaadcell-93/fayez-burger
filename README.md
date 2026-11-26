# Fayez Burger — menu + ordering site (concept demo)

A web menu and ordering site for **Fayez Burger** (Instagram `@fayezburger`, delivery 70 868 605), built as a **pitch demo**. Same engine as the Burgero / Boneless / Marvellous builds (menu, product sheet, cart, WhatsApp checkout), with a look of its own taken from their Instagram: dark smoky backdrop, black-and-white checkered tray paper, maroon + orange label boxes, their Arabic line "جَوَّعْتَك... ما هيك؟".

## Run it
No build step. `python -m http.server 8080` in this folder, then open http://localhost:8080.

## Files
| File | What it is |
|---|---|
| `index.html` | Structure + all CSS |
| `app.js` | Physics hero, menu board, product sheet, search, cart, WhatsApp checkout |
| `menu-data.js` | **The menu.** 45 items, prices in LBP, copied from their delivery-app menu (Nov 2026). Phone, WhatsApp, hours, links |
| `assets/food/` | Cut-outs of their own food photos (Instagram posts): smashed burger, chicken burger, sub, buffalo cheese fries, crispy platter, creamy pasta |
| `assets/menu/` | 14 product photos from their delivery-app listing |
| `assets/logo.png` | Their logo |
| `assets/vendor/matter.min.js` | Matter.js 0.20.0 (MIT), the 2D physics engine for the falling food |

## What it does
1. **Free-falling hero:** their real food drops one by one with real physics onto the checkered tray paper, bounces, squashes on landing, kicks up crumbs and makes the tray thump. Then fries, jalapeños, sesame seeds, lettuce and cheese rain down and pile up. On desktop you can **grab and throw** the food (double-click for more toppings); on phones, tap food to make it hop or tap the tray for a handful of toppings (page scrolling still works). Physics pauses when the hero is off screen.
2. **Menu board** with all 7 categories (Starters, Sandwiches, Burgers, Pasta, Platters, Dips & Sauces, Beverages). Each category header has food that falls in when you scroll to it. Items with photos get big photo cards; everything is also in the full list with Popular / Not available badges like their app.
3. **Product sheet:** pick 2 or 5 Mozzarella Sticks, beef or chicken patty, tap ingredients to remove them ("No corn"), add dips and drinks, quantity, live price.
4. **Search** (top bar or `/`): names and ingredients, quick chips (Popular, Chicken, Mushroom, Spicy, Cheddar, Under 550,000).
5. **Cart + checkout:** delivery or pick-up, Lebanese phone check, address + optional GPS pin, a "we're closed" note outside 12 PM – 12 AM and on Wednesdays, then the order goes to WhatsApp typed out.
6. Open/closed badge on Beirut time, hours table, call + directions buttons, Instagram + TikTok.

## Demo mode
`whatsapp: ''` in `menu-data.js` = nothing is sent; the site shows the message the restaurant would get. To go live: `whatsapp: '96170868605'` (only with their OK). Also remove `noindex` from `index.html` and the "Concept demo" labels.

## Before launch, ask them
- **Photos** for items without one (fries, mozzarella sticks, the 2 pastas, crispy/escalope/grilled plates, most sandwiches). Category headers use their Instagram shots meanwhile.
- **Full descriptions:** their app cuts some off ("…"). Those items are marked and the sheet says so.
- **Their Google Maps link** (the profile link is shortened, `F.maps` searches "Fayez Burger" for now) and their area / delivery fee.
- **Sauce Fayez:** what's in it (it's on half the menu, worth a line).
- Prices are LBP from the app. Confirm they're current.
