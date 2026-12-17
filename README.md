# AKS by Atif Abbas — Shop Website

Ladies clothing store website: bridal wear, wedding lehengas, suits, silk, cotton, casual wear and shawls.
Fairdeal Shopping Complex, Srinagar, J&K.

**Daily products are managed in a Google Sheet. You don't need to touch the code.**

---

## PART A — Daily use: add, change or remove products (from your phone)

Your Google Sheet has these columns:

| Name | Price | Old Price | Section | Tag | Photo | Description | Sold Out |
|---|---|---|---|---|---|---|---|
| Red bridal lehenga | 45000 | 52000 | Bridal | New | (photo link) | Heavy zardozi work | |

- **Name**: required. Without a name the row is ignored.
- **Price**: numbers only, like 45000. Leave it empty to show "Ask for price".
- **Old Price**: optional. It shows crossed out, for discounts.
- **Section**: one of Bridal, Lehenga, Suits, Silk, Cotton, Casual, Shawls.
- **Tag**: optional. New, Sale or Bestseller.
- **Photo**: the Google Drive share link of the photo (see below).
- **Description**: optional short line.
- **Sold Out**: type **yes** to show the item as Sold Out, or leave empty.

Items in the lowest rows of the sheet appear first on the website.

### Add a new item
1. Take the photo with your phone, holding it upright.
2. Open the **Google Drive** app, open the **AKS photos** folder, tap **+** and choose **Upload**.
3. On the uploaded photo, tap **⋮**, then **Copy link**.
4. Open the **Google Sheets** app, open the AKS products sheet, add a new row at the bottom and fill it in. Paste the link in **Photo**.
5. The website updates by itself within about 5 minutes.

### Item sold out
Type **yes** in its Sold Out column, or delete the whole row.

### Change a price
Change the number in the sheet.

---

## PART B — One-time setup

### 1. Make the photo folder in Google Drive
1. In Google Drive (on your brother's Gmail), create a folder called **AKS photos**.
2. Open the folder's **Share** setting. Under *General access*, choose **Anyone with the link** (Viewer) and tap **Done**.

Photos uploaded into this folder can then be seen on the website.

### 2. Make the Google Sheet
1. Go to sheets.google.com on a laptop and create a **Blank** spreadsheet named **AKS products**.
2. Click **File → Import → Upload** and choose `AKS-products-sheet.csv` from this folder. Pick **Replace current sheet** and click **Import data**. This adds the column headings and a few example rows.
3. Click **File → Share → Publish to web**. Under *Link*, choose the sheet and pick **Comma-separated values (.csv)**. Click **Publish**, confirm, and **copy the link**.

### 3. Put the sheet link into the website (one time only)
Open `js/products.js` on GitHub, click the ✏️ pencil, and paste the link between the quotes:

```js
sheetLink: "https://docs.google.com/spreadsheets/d/e/....../pub?output=csv"
```

Click **Commit changes**. From now on the website reads products from the sheet.

If the sheet link is empty or the sheet can't be read, the website shows the example products in `js/products.js` instead.

### 4. Put the website online with GitHub Pages
1. Sign up at github.com with your brother's Gmail.
2. Click **+ → New repository**, name it `aks-website`, choose **Public**, and click **Create repository**.
3. Click **uploading an existing file** and drag in everything inside this folder. Then click **Commit changes**.
4. Go to **Settings → Pages**, set *Branch* to `main` and `/ (root)`, and click **Save**.
5. After 2–3 minutes your site is live at `https://YOUR-USERNAME.github.io/aks-website/`.

---

## Other settings (in `js/products.js`)
- Phone, WhatsApp, timings, Instagram, Facebook: in the `SHOP` section at the top.
- **Logo**: upload your logo into the `images` folder on GitHub (e.g. `logo.png`), then set `logo: "images/logo.png"`.
- Sections (categories): in the `CATEGORIES` list.

## How ordering works
Customers add items to their bag and tap **Order on WhatsApp**. WhatsApp opens with their order list and total, ready to send to +91 78897 16422.
