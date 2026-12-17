/* =========================================================
   AKS by Atif Abbas — SHOP SETTINGS
   ---------------------------------------------------------
   DAILY PRODUCTS ARE MANAGED IN THE GOOGLE SHEET, NOT HERE.
   You only edit this file ONCE, to paste the Google Sheet
   link into  sheetLink  below.

   The PRODUCTS list at the bottom is only a backup: it is shown
   if sheetLink is empty or the sheet can't be loaded.
   ========================================================= */

const SHOP = {
  name: "AKS by Atif Abbas",
  logo: "",                          // your logo, e.g. "logo.png" (leave "" to show the text logo)
  tagline: "Bridal • Wedding • Silk • Cotton • Casual • Shawls",
  address: "Fairdeal Shopping Complex, Srinagar, Jammu & Kashmir",
  phone: "+91 78897 16422",          // shop number shown on the website
  whatsapp: "917889716422",          // country code + number, no + or spaces
  email: "",                         // optional, e.g. "aks@gmail.com"
  instagram: "aksbyatif",            // Instagram username (without @)
  facebookName: "AKS Atif Abbas",    // name shown for Facebook
  facebookLink: "https://www.facebook.com/search/top?q=AKS%20Atif%20Abbas", // replace with your page link if you have it
  hours: "Mon – Sat: 10:00 AM – 8:00 PM  |  Sunday Closed",
  currency: "₹",

  /* Paste your Google Sheet "Publish to web" CSV link between the quotes.
     It looks like: https://docs.google.com/spreadsheets/d/e/2PACX-..../pub?output=csv */
  sheetLink: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTJ5Fy1TZ_0GiSBrJZliIsLtpGTjNyHVN78aCPOQIJRt3RwbRVlVLNxYIbHqHdETitTgiZVfSgxJIpj/pub?gid=0&single=true&output=csv"
};

/* Categories shown on the website (filter buttons + category cards) */
const CATEGORIES = [
  { id: "bridal",  name: "Bridal Wear",     note: "Lehengas & sets for the big day" },
  { id: "lehenga", name: "Lehengas",        note: "Festive & wedding lehengas" },
  { id: "suits",   name: "Suits",           note: "Kashmiri, Pakistani & designer suits" },
  { id: "silk",    name: "Silk Collection", note: "Rich silks & sarees" },
  { id: "cotton",  name: "Cotton",          note: "Light, breathable daily wear" },
  { id: "casual",  name: "Casual Wear",     note: "Kurtis, co-ords & everyday" },
  { id: "shawls",  name: "Shawls",          note: "Pashmina, Kani & embroidered shawls" }
];

/* Backup / example products (used only when sheetLink is empty). */
const PRODUCTS = [
  { id: 1,  name: "Royal Red Bridal Lehenga",        category: "bridal",  price: 45000, oldPrice: 52000, tag: "Bestseller", image: "", description: "Heavy zardozi & sequin work with double dupatta." },
  { id: 2,  name: "Maroon Velvet Bridal Set",        category: "bridal",  price: 38500, oldPrice: 0,     tag: "New",        image: "", description: "Velvet lehenga with antique gold embroidery." },
  { id: 3,  name: "Pastel Pink Wedding Lehenga",     category: "lehenga", price: 24000, oldPrice: 27500, tag: "",           image: "", description: "Net lehenga with mirror and thread work." },
  { id: 4,  name: "Emerald Green Festive Lehenga",   category: "lehenga", price: 18500, oldPrice: 0,     tag: "",           image: "", description: "Georgette with gota-patti detailing." },
  { id: 5,  name: "Kashmiri Tilla Work Suit",        category: "suits",   price: 8500,  oldPrice: 0,     tag: "Bestseller", image: "", description: "Hand tilla embroidery on fine wool blend." },
  { id: 6,  name: "Pakistani Style Lawn Suit",       category: "suits",   price: 3200,  oldPrice: 3800,  tag: "Sale",       image: "", description: "3-piece printed lawn with chiffon dupatta." },
  { id: 7,  name: "Designer Party Wear Suit",        category: "suits",   price: 6900,  oldPrice: 0,     tag: "New",        image: "", description: "Sharara set with embroidered yoke." },
  { id: 8,  name: "Banarasi Silk Saree",             category: "silk",    price: 12500, oldPrice: 0,     tag: "",           image: "", description: "Pure zari weave with rich pallu." },
  { id: 9,  name: "Raw Silk Kurta Set",              category: "silk",    price: 5400,  oldPrice: 6200,  tag: "Sale",       image: "", description: "Raw silk kurta, pants & organza dupatta." },
  { id: 10, name: "Printed Cotton Suit",             category: "cotton",  price: 1850,  oldPrice: 0,     tag: "",           image: "", description: "Soft cotton, block print, daily wear." },
  { id: 11, name: "Chikankari Cotton Kurti",         category: "cotton",  price: 1450,  oldPrice: 0,     tag: "New",        image: "", description: "Hand chikankari on breathable cotton." },
  { id: 12, name: "Casual Co-ord Set",               category: "casual",  price: 2200,  oldPrice: 2600,  tag: "Sale",       image: "", description: "Relaxed fit top & pants for everyday." },
  { id: 13, name: "Everyday Rayon Kurti",            category: "casual",  price: 950,   oldPrice: 0,     tag: "",           image: "", description: "Easy-care rayon in multiple colours." },
  { id: 14, name: "Pure Pashmina Shawl",             category: "shawls",  price: 15000, oldPrice: 0,     tag: "Bestseller", image: "", description: "Hand-woven Kashmiri pashmina, soft and warm." },
  { id: 15, name: "Kani Shawl",                      category: "shawls",  price: 22000, oldPrice: 0,     tag: "",           image: "", description: "Traditional Kani weave with intricate patterns." },
  { id: 16, name: "Sozni Embroidered Shawl",         category: "shawls",  price: 9500,  oldPrice: 11000, tag: "Sale",       image: "", description: "Fine hand sozni needlework on wool." }
];
