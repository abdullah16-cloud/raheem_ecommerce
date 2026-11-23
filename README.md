# 🍔 Raheem Burger – Premium Restaurant Website

A modern, fast, and responsive web application built for **Raheem Burger** using **React.js**, **Vite**, and **CSS3**. Designed with a premium fast-food aesthetic featuring a bold **Black, Red, and Yellow** color scheme, high-definition food photography, smooth animations, an interactive cart system, and WhatsApp ordering.

---

## 🚀 Live Demo & How to Run

The development server is already running! You can view it in your browser:

- **Local Address:** [http://localhost:5173/](http://localhost:5173/)
- **Network Address:** Accessible on local Wi-Fi / mobile devices on the same network

To start or restart the project manually:
```bash
# Start development server
npm run dev

# Or build for production
npm run build

# Preview production build
npm run preview
```

---

## 🎨 Theme & Visual Highlights

- **Palette:** Deep Charcoal Black (`#0a0a0c`), Vibrant Crimson Red (`#e50914`), and Golden Amber Yellow (`#ffb703`).
- **Typography:** Bold display headers with **Oswald** and clean, modern body typography with **Montserrat**.
- **Images:** High-resolution, appetizing food images loaded over CDN with fallback handling.
- **Responsiveness:** Fluid grid and flex layouts optimized for Mobile, Tablet, and Desktop.

---

## 📱 Features & Website Sections

1. **Top Announcement Bar & Sticky Navbar:**
   - Free delivery alert banner (orders over Rs. 1,500)
   - Store hours and direct call quick links
   - Brand logo with glowing burger badge
   - Smooth navigation links with scroll spy
   - Cart button with dynamic badge counter
   - Responsive mobile navigation drawer

2. **Hero Section:**
   - Mouthwatering hero burger presentation with glowing lighting aura
   - Heading: *"Welcome to Raheem Burger"*
   - Subtitle: *"Fresh, Juicy & Delicious Burgers"*
   - Dual Call-to-Actions: *Explore Menu* and *Special Deals*
   - Floating badges: Starting price (*Rs. 420*), *100% Prime Cuts*, and *Sizzling Hot*
   - Trust highlights: 4.9★ rating, 30-min fast delivery, 100% Halal fresh daily preparation

3. **Popular Menu:**
   - Category filtering (*All Items, Gourmet Burgers, Sides & Starters, Cold Drinks*)
   - Real-time search bar
   - Detailed food cards for all requested items:
     - **Zinger Burger** (Rs. 480) - *Bestseller*
     - **Chicken Burger** (Rs. 420) - *Classic*
     - **Beef Burger** (Rs. 580) - *Chef's Choice*
     - **Cheese Burger** (Rs. 490) - *Must Try*
     - **Double Patty Burger** (Rs. 750) - *Mega Feast*
     - **Crispy Peri Fries** (Rs. 220) - *Crispy*
     - **Chicken Nuggets 6 Pcs** (Rs. 350) - *Kid's Favorite*
     - **Cold Drinks 330ml Can** (Rs. 120) - *Chilled*
     - **Loaded Beast Fries** (Rs. 450) - *Customer Top Pick*
   - Realistic sample prices in **Pakistani Rupees (PKR)**
   - Instant "Add to Cart" button with quantity badge and toast notification

4. **Special Offers & Combo Deals:**
   - **Buy 1 Get 1 Free Deal** (Rs. 650, Save Rs. 310)
   - **Burger + Fries + Drink Deal** (Rs. 699, Save Rs. 121)
   - **Family Special Deal** (Rs. 2,199, Save Rs. 651)
   - "Claim Deal" one-click add to cart
   - VIP party and event catering banner with direct WhatsApp inquiry

5. **About Us Section:**
   - Passion story and history of Raheem Burger in Lahore
   - 4 Core Pillars: *Fresh Ingredients Daily*, *Signature Secret Recipe*, *100% Halal & Hygienic*, and *Customer Satisfaction*
   - Floating "5+ Years of Mastery" badge
   - Live counters: 50K+ burgers served, 4.9★ rating, 100% Halal daily prep

6. **Food Gallery:**
   - Interactive category tabs (*All, Burgers, Sides, Kitchen*)
   - Zoom animations on hover
   - Fullscreen **Lightbox Modal** on click with captions

7. **Customer Reviews & Testimonials:**
   - Real customer reviews from burger enthusiasts in Lahore (Hamza Tariq, Fatima Noor, Bilal Sheikh)
   - 5-star ratings, reviewer avatars, and favorite dish highlights
   - Aggregate score card (4.9 / 5.0)
   - Interactive **"Write a Review" modal dialog** that immediately publishes reviews to the live state

8. **Contact Section & Location:**
   - Restaurant Name: **Raheem Burger**
   - Address: *Shop #14, Food Street, Main Boulevard, Gulberg III, Lahore, Pakistan*
   - Phone Numbers: *+92 300 1234567* & *+92 42 35789000*
   - Opening Hours: *Mon – Thu: 12:00 PM – 02:00 AM | Fri – Sun: 01:00 PM – 03:30 AM*
   - Embedded Google Maps location
   - Interactive contact form with form validation and success confirmation

9. **Shopping Cart & Automated WhatsApp Ordering:**
   - Slide-over drawer with smooth animations
   - Quantity controls (`+` and `-`)
   - Remove item and clear cart buttons
   - Free delivery progress tracker (unlocks free delivery over Rs. 1,500)
   - Automatic calculations in PKR (Subtotal, Delivery Fee, Total)
   - Delivery or Takeaway option selector
   - Customer details input (Name, Phone, Delivery Address, Special Instructions)
   - **WhatsApp Checkout Button:** Automatically formats a clean, organized WhatsApp message with all line items, quantities, subtotal, delivery fee, grand total, and delivery instructions, and opens the chat with the restaurant owner!

10. **Floating Action Controls:**
    - Floating Cart Launcher with live counter
    - Floating WhatsApp quick-chat button
    - Smooth Scroll-to-Top button

---

## ⚙️ How to Update Restaurant Details & WhatsApp Number

Open the file:
[`src/config/restaurantInfo.js`](file:///c:/Users/Hp/Desktop/raheem%20khan/src/config/restaurantInfo.js)

```javascript
export const RESTAURANT_INFO = {
  name: "Raheem Burger",
  // CHANGE THIS TO THE RESTAURANT OWNER'S REAL WHATSAPP NUMBER:
  // Use international format without '+' or spaces (e.g. 923001234567 for Pakistan)
  whatsappNumber: "923001234567",
  whatsappDisplay: "+92 300 1234567",
  phone: "+92 300 1234567",
  address: "Shop #14, Food Street, Main Boulevard, Gulberg III, Lahore, Pakistan",
  // ...
};
```
Whenever this file is edited, the website and WhatsApp ordering links automatically update!

---

## 📁 Project Structure

```
raheem-khan/
├── index.html                   # HTML entry point with Google Fonts & Meta tags
├── package.json                 # Project dependencies & scripts
├── vite.config.js               # Vite configuration
├── src/
│   ├── config/
│   │   └── restaurantInfo.js    # Restaurant owner contact & WhatsApp configuration
│   ├── data/
│   │   ├── menuData.js          # Menu items, prices in PKR, and special deals
│   │   ├── galleryData.js       # Gallery items & categories
│   │   └── reviewsData.js       # Customer testimonials
│   ├── components/
│   │   ├── Icons.jsx            # High-performance SVG icon collection
│   │   ├── Navbar.jsx           # Header, navigation, and mobile drawer
│   │   ├── Hero.jsx             # Hero showcase & CTAs
│   │   ├── PopularMenu.jsx      # Menu grid, search & category filters
│   │   ├── SpecialOffers.jsx    # Combo deals & catering banner
│   │   ├── AboutUs.jsx          # Story, pillars & metrics
│   │   ├── FoodGallery.jsx      # Gallery grid with lightbox modal
│   │   ├── CustomerReviews.jsx  # Reviews & review submission modal
│   │   ├── ContactSection.jsx   # Contact info, map & validated form
│   │   ├── CartDrawer.jsx       # Cart slide-over with WhatsApp generator
│   │   ├── FloatingActions.jsx  # Floating Cart, WhatsApp & Back-to-Top
│   │   ├── Toast.jsx            # Toast alert on item added
│   │   └── Footer.jsx           # Footer info & quick links
│   ├── App.jsx                  # Main application state & assembly
│   ├── App.css                  # Modern dark-theme CSS styles & animations
│   ├── index.css                # Base resets, variables & typography
│   └── main.jsx                 # React root render
```
