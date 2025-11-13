# Quick Start Guide

## 🚀 Getting Started

1. **Install dependencies** (if not already done):
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Key Files & Directories

### Pages
- `app/page.jsx` - Homepage with flight search
- `app/search/page.jsx` - Flight search results
- `app/insurance/page.jsx` - Insurance dashboard

### Components
- `components/ui/` - Reusable UI components
- `components/flights/` - Flight-related components
- `components/3d/Globe.jsx` - 3D globe animation
- `components/web3/` - Web3 wallet integration

### API Routes (Mock)
- `app/api/mock/flights/` - Mock flight search API
- `app/api/mock/insurance/` - Mock insurance APIs

### Data
- `data/mockFlights.js` - Sample flight data
- `data/mockInsurance.js` - Sample insurance data

## 🔌 Connecting to Backend

### Django REST API
1. Update `NEXT_PUBLIC_API_URL` in `.env.local`
2. Replace mock API calls in `services/api.js`
3. Update API endpoints in pages to match Django routes

### Web3 Smart Contracts
1. Add WalletConnect Project ID to `.env.local`
2. Update contract address in `lib/web3.js`
3. Add contract ABI from your smart contract
4. Implement actual contract interactions in `app/insurance/page.jsx`

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme.

### Fonts
The project uses Inter font. Change in `app/layout.jsx` and `app/globals.css`.

### 3D Globe
Customize the globe in `components/3d/Globe.jsx` - adjust colors, flight paths, and animation speed.

## 🐛 Troubleshooting

### Dependency Issues
If you encounter peer dependency conflicts, use:
```bash
npm install --legacy-peer-deps
```

### Web3 Connection Issues
- Ensure WalletConnect Project ID is set
- Check browser console for connection errors
- Verify network configuration in `components/web3/Web3Provider.jsx`

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install --legacy-peer-deps`

## 📚 Next Steps

1. Connect Django REST API endpoints
2. Deploy smart contracts and update addresses
3. Add real flight data integration
4. Implement user authentication
5. Add analytics tracking

