# 📊 Snack Sales & Debtor Tracker PWA

A modern, professional Progressive Web App (PWA) for snack sellers to track instant payments, debtors, monthly sales, revenue, profit, and outstanding debt.

## ✨ Features

### Dashboard
- **Today's Revenue** - Track daily sales at a glance
- **Monthly Revenue** - Total revenue for the current month
- **Monthly Profit** - Calculate profit after costs
- **Outstanding Debt** - See total amount owed by debtors
- **Total Debtors** - Quick count of active debtors
- **Total Transactions** - View total transaction count
- **Monthly Report** - Units sold, average sale, average profit

### Sales Management
- **Instant Payment** - Record immediate sales with automatic calculation
- **Debtor Management** - Add customers who owe money
- **Mark as Paid** - Convert debtor records to paid status
- **Delete Records** - Remove incorrect entries

### Analytics
- **Transaction History** - Complete record of all sales
- **Search Functionality** - Find customers by name
- **Filter Options** - View Paid/Owing/All transactions
- **Status Badges** - Quick visual indicators

### Settings
- **Snack Name** - Customize the product name
- **Cost Price** - Set your cost per unit
- **Selling Price** - Set your retail price
- **Automatic Profit Calculation** - Real-time profit per unit display

### Data Management
- **LocalStorage** - All data persists locally
- **Export to CSV** - Generate downloadable reports
- **Print Reports** - Professional formatted printouts
- **Data Backup** - Store data safely on device

### PWA Features
- **Installable** - Add to home screen on mobile
- **Offline Support** - Works without internet connection
- **Fast Loading** - Optimized performance
- **Service Worker** - Background sync and caching

## 🎨 Design

### Color Scheme
- **Primary:** Green Gradient (#22c55e to #16a34a) with white accents
- **Success:** #22c55e (Green)
- **Danger:** #ef4444 (Red)
- **Background:** #f8fafc (Light Slate)
- **Surface:** #ffffff (White)

### UI Components
- Glassmorphism cards with backdrop blur
- Smooth animations and transitions
- Floating action buttons
- Rounded corners (16px radius)
- Responsive design (mobile-first)
- Dark mode support

## 📱 Installation

### Web Browser
1. Open the app in any modern web browser
2. Click "Add to Home Screen" when prompted
3. The app installs automatically

### Desktop
1. Works in Chrome, Edge, Firefox, Safari
2. Can be pinned to taskbar/dock

### Mobile
1. iOS: Open in Safari → Share → Add to Home Screen
2. Android: Chrome → Menu → Install App
3. Device: Tap home screen, add bookmark

## 🚀 Usage Guide

### First Time Setup
1. Click the **⚙️ Settings** icon in the header
2. Enter your snack name (e.g., "Puff Puff")
3. Set your cost price per unit
4. Set your selling price per unit
5. Click "Save Settings"

### Recording Instant Payment
1. Click **✓ Instant Payment** button
2. Enter customer name
3. Enter quantity purchased
4. Total amount and profit calculate automatically
5. Click "Save Sale"
6. Dashboard updates instantly

### Adding a Debtor
1. Click **📋 Add Debtor** button
2. Enter customer name
3. Enter quantity purchased
4. Amount owed and profit expected calculate automatically
5. Click "Add Debtor"
6. Added to Debtors list

### Managing Debtors
1. Go to **Debtors** tab
2. View list of all outstanding debts
3. Click **Paid** to mark as paid and add to revenue
4. Click **Delete** to remove the record
5. Transaction history updates automatically

### Viewing Transactions
1. Go to **History** tab
2. View all sales and debtor records
3. Use filter buttons: All, Paid, Owing
4. Search by customer name
5. Transactions sorted by date (newest first)

### Exporting Data
1. Scroll to **Export Data** section
2. **📥 Export to CSV** - Downloads spreadsheet file
3. **🖨️ Print Report** - Opens print dialog
4. **🗑️ Clear All Data** - Wipes all records (with confirmation)

### Search & Filter
- Search works across all tabs
- Filters available on History tab
- Real-time results as you type

## 💾 Data Storage

### LocalStorage
- All data stored locally on your device
- Data persists after closing browser
- No internet required for viewing data
- Only synced when online (for backups)

### Backup & Export
- Export to CSV format for backup
- Import capabilities can be added
- Print receipts and reports anytime

## 📊 Formulas

### Revenue Calculation
```
Revenue = Quantity × Selling Price
```

### Profit Calculation
```
Profit = Quantity × (Selling Price - Cost Price)
```

### Monthly Metrics
- **Monthly Revenue:** Sum of all paid transactions in current month
- **Monthly Profit:** Sum of profit from all paid transactions
- **Outstanding Debt:** Sum of all pending debtor amounts
- **Average Sale:** Monthly Revenue ÷ Number of Transactions
- **Average Profit:** Monthly Profit ÷ Number of Transactions

## 🎯 Business Use Cases

### Daily Sales Recording
- Record each sale instantly on your phone
- See daily revenue at a glance
- No need for manual calculations

### Debtor Tracking
- Monitor who owes money
- Track amount owed
- See when they purchased
- Mark as paid when they pay

### Monthly Reporting
- Generate professional reports
- Export for accounting
- Print for records
- Track business growth

### Inventory Insights
- See daily/monthly volume
- Average transaction size
- Profit margins
- Sales trends

## 🔧 Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid/Flexbox
- **JavaScript (Vanilla)** - Pure ES6+ code
- **LocalStorage API** - Data persistence
- **Service Worker** - Offline support
- **Web App Manifest** - Installable PWA

## 📋 Browser Support

### Fully Supported
- Chrome 90+
- Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

### Features Requiring Modern Browser
- Service Worker (for offline)
- Manifest (for installability)
- localStorage (for data persistence)

## ⚡ Performance

- **Page Load:** < 2 seconds
- **App Size:** < 500KB
- **No External Dependencies:** Zero npm packages
- **Offline Performance:** Instant loading from cache
- **Mobile Optimized:** Fast on 4G and 3G

## 🔒 Security

- **Client-side Only:** No server communication required
- **No Personal Data Collection:** Data stays on your device
- **No Tracking:** Completely private
- **No Advertisements:** Clean interface
- **HTTPS Ready:** Can be served over HTTPS

## 📝 File Structure

```
TrackKokoro/
├── index.html          (Main HTML file)
├── styles.css          (All styling)
├── script.js           (Application logic)
├── manifest.json       (PWA manifest)
├── service-worker.js   (Offline support)
└── README.md          (This file)
```

## 🚀 Getting Started

### Option 1: Open Directly
1. Save all files in a folder
2. Open `index.html` in your browser
3. Add to home screen

### Option 2: Local Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server
```

Then visit `http://localhost:8000`

### Option 3: Deploy Online
1. Upload files to any web host
2. Ensure HTTPS is enabled
3. Share the link with users
4. Users can install PWA

## 💡 Tips for Best Results

1. **Set Settings First** - Configure snack name and prices
2. **Use Consistent Names** - Same customer name for searching
3. **Regular Exports** - Export data weekly for backup
4. **Regular Payments** - Mark debtors as paid promptly
5. **Monitor Trends** - Check monthly reports regularly

## 🐛 Troubleshooting

### Data Not Saving
- Check browser LocalStorage limit
- Clear browser cache and try again
- Check if cookies are enabled

### Service Worker Not Working
- Clear browser cache
- Re-register service worker (refresh page)
- Check browser console for errors

### App Not Installable
- Use Chrome, Edge, or Firefox
- Ensure browsing over HTTPS (for online deployments)
- Try desktop version first

### Calculations Wrong
- Check cost and selling prices in settings
- Ensure quantity is entered correctly
- Clear browser cache if old values appear

## 📞 Support

### Common Issues
- **App won't open?** - Clear cache, reload page
- **Data lost?** - Check localStorage isn't disabled
- **Install not working?** - Try different browser

### Tips
- Bookmark the app for easy access
- Export data regularly for backup
- Use "Print Report" for physical records

## 📈 Future Enhancements

Possible features for future versions:
- Graph/chart analytics
- Monthly trends visualization
- Customer history per person
- Multiple products support
- Cloud backup (optional)
- Team collaboration
- Receipt generation
- Invoice creation

## ⚖️ License

This application is free to use for personal and business purposes.

## 🙏 Acknowledgments

Built with modern web technologies for maximum accessibility and performance.

---

**Made with ❤️ for small business owners**

**Version 1.0** | Last Updated: 2026-06-28
