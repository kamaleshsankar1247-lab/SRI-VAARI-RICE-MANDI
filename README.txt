SRI VARI RICE MANDI – WEBSITE
=============================

PAGES
index.html (Home) · about.html · products.html · how-to-order.html
blog.html (From Farm to Your Kitchen) · contact.html · order.html (My Order)

HOW TO OPEN
Open the folder in VS Code and use Live Server (recommended), or upload
the whole folder to hosting. Live location works only on Live Server
(127.0.0.1 / localhost) or on an https:// website.

HOW ORDERING WORKS
1. Customer adds rice (5 kg / 10 kg / 26 kg bags) on Home or Products.
2. On "My Order" they fill name, mobile, Home delivery or Shop pickup.
3. For delivery they share location in any of 3 ways:
     - "Use my live location" (phone GPS)
     - Search their area / street
     - Tap the map or drag the pin to their house
4. "Send Order on WhatsApp" opens WhatsApp to +91 86085 49877 with the
   order + a Google Maps link of their location. Tap the link to navigate.

AFTER SENDING: the basket empties automatically. Name, phone and address
are remembered, and an "Order again" button refills the last order in one tap.

MAP: OpenStreetMap + Leaflet (free, no API key). Needs internet.

HOW TO CHANGE THINGS (script.js, top of the file)
- WHATSAPP_NUMBER = '918608549877'
- BAG_SIZES = [5, 10, 26]
- PRODUCTS list: name, Tamil name, description, price (null = "Price on WhatsApp")

PRODUCT PHOTOS
- Photos are in assets/products/ (vertical, 600 x 800), each with a small
  phone copy named ...-360.webp (360 x 480). To change a photo, replace BOTH
  files with the same names (the small copy keeps the site fast on phones). To add a product, add the photo there
  and a new line in the PRODUCTS list in script.js (photo: 'file-name').
- sizes: [5, 10, 26] for rice bags, [1] for 1 kg basmati packets.
- The first product in the list shows first (Royal Bullet = best seller).

PHONE NUMBERS
- Call buttons: +91 97907 15098 (shown first everywhere)
- Second number: +91 86085 49877 (shown below)
- WhatsApp orders: +91 86085 49877

AFTER AN ORDER
- After "Send Order on WhatsApp", the cart clears automatically when the
  page is refreshed. "Order again" brings the same order back.

FAST LOADING
- Product photos load only when the customer scrolls to them, and phones
  get the small (-360) copies. The home picture loads first.
- When you add a new product photo, also make a 360 x 480 copy named
  name-360.webp (any free online image resizer can do this).

DAILY PRICES (GOOGLE SHEET)
- Sri_Vari_Rice_Prices.csv = your price sheet. Upload it to Google Drive and
  open it with Google Sheets.
- Type the price of ONE bag in each column (5 kg / 10 kg / 26 kg / 1 kg).
  Numbers only, like 1450. Leave empty = "Price on WhatsApp". "-" = size not sold.
- Never change the "id" column or the first row (headings).
- One time: File > Share > Publish to web > choose the sheet + "Comma-separated
  values (.csv)" > Publish > copy the link. Paste it in script.js:
      const PRICE_SHEET_URL = 'paste-link-here';
  then upload the website folder to Netlify once.
- Every day after that: just change the numbers in the Google Sheets app.
  The website shows new prices within about 5 minutes.
- New rice? Add a row with the same id as in the PRODUCTS list in script.js.
