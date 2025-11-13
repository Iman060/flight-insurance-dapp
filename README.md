# Flyy - Flight Search & Insurance DApp

A full-stack Next.js application that provides flight search functionality and parametric flight delay insurance powered by blockchain technology. Built with a Skyscanner-inspired UI, 3D interactive visuals, and Web3 integration.

## 🚀 Features

### Core Functionality
- **Flight Search**: Search and compare flights with advanced filtering
- **Parametric Insurance**: Blockchain-powered flight delay insurance with automatic payouts
- **3D Visualizations**: Interactive globe with flight path animations using Three.js
- **Web3 Integration**: Wallet connect, transaction status tracking, and smart contract interaction

### UI/UX
- Skyscanner-inspired clean, minimalistic design
- Responsive layout with sticky navbar and filters
- Smooth animations and transitions
- Skeleton loading states
- Lazy loading for performance
- Full accessibility support (WCAG AA compliant)

### Technical Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: TailwindCSS 4
- **3D Graphics**: Three.js with React Three Fiber
- **Web3**: Wagmi, RainbowKit, Ethers.js
- **State Management**: Zustand
- **Forms**: React Hook Form
- **Animations**: Framer Motion

## 📁 Project Structure

```
flight-insurance-dapp/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes (mock data)
│   ├── insurance/         # Insurance page
│   ├── search/            # Flight search results
│   ├── layout.jsx         # Root layout
│   ├── page.jsx           # Homepage
│   ├── sitemap.js         # SEO sitemap
│   └── robots.js          # SEO robots.txt
├── components/
│   ├── 3d/               # Three.js components
│   ├── flights/          # Flight-related components
│   ├── layout/           # Layout components (Navbar)
│   ├── ui/               # Reusable UI components
│   └── web3/             # Web3 integration components
├── data/                 # Mock data
├── lib/                  # Utilities and helpers
├── services/             # API service layer
└── public/               # Static assets
```

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd flight-insurance-dapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔌 Backend Integration

### Django REST API Connection

The project is structured to easily connect to a Django REST API backend. Look for `TODO: Connect to Django backend` comments throughout the codebase.

**Key integration points:**

1. **API Service Layer** (`services/api.js`)
   - Replace mock API calls with actual Django endpoints
   - Update `API_BASE_URL` in environment variables

2. **Flight Search** (`app/search/page.jsx`)
   - Connect to Django flight search endpoint
   - Update filter logic to match backend API

3. **Insurance APIs** (`app/insurance/page.jsx`)
   - Connect policy, claims, and oracle event endpoints
   - Integrate with smart contract minting

### Web3 Smart Contract Integration

1. **Contract Configuration** (`lib/web3.js`)
   - Update `INSURANCE_CONTRACT_ADDRESS` with deployed contract address
   - Add contract ABI from Django backend or contract repository

2. **Policy Purchase** (`app/insurance/page.jsx`)
   - Implement actual smart contract interaction
   - Connect to oracle for flight delay verification

3. **Transaction Handling** (`components/web3/WalletConnect.jsx`)
   - Add transaction status monitoring
   - Implement event subscription for contract events

## 🎨 Component Library

All reusable components are located in `components/ui/`:

- **Button**: Multiple variants (primary, secondary, outline, ghost, danger)
- **Modal**: Accessible modal with backdrop
- **Toast**: Toast notifications with promise states
- **Carousel**: Auto-playing image/content carousel
- **Accordion**: Collapsible content sections
- **Bento Grid**: Feature grid layout
- **Breadcrumbs**: Navigation breadcrumbs
- **Checklist**: Multi-select checklist
- **RadioButton**: Radio button group
- **Tabs**: Tabbed interface
- **SearchBox**: Search input with icon
- **Skeleton**: Loading skeleton components
- **Pagination**: Page navigation

## 📊 Mock Data

Mock data is provided in the `data/` directory:
- `mockFlights.js`: Sample flight search results
- `mockInsurance.js`: Sample insurance policies, claims, and oracle events

Replace with real data from Django backend when ready.

## 🔍 SEO Configuration

- **Sitemap**: Automatically generated at `/sitemap.xml`
- **Robots.txt**: Configured at `/robots.txt`
- **Metadata**: SEO metadata in `app/layout.jsx`
- **Open Graph**: Social sharing tags included

## 🚀 Performance

- **Lazy Loading**: Dynamic imports for heavy components (3D Globe)
- **Skeleton Loaders**: Loading states for better UX
- **Code Splitting**: Automatic with Next.js App Router
- **Image Optimization**: Next.js Image component ready
- **Performance Budget**: Target p95 TTI ≤ 3.5s

## 🧪 Testing

```bash
# Run linting
npm run lint

# Build for production
npm run build

# Start production server
npm start
```

## 📝 TODO / Future Enhancements

### Backend Integration
- [ ] Connect Django REST API for flight search
- [ ] Integrate smart contract for policy minting
- [ ] Connect oracle service for flight delay verification
- [ ] Add user authentication and profile management

### Features
- [ ] Flight booking flow
- [ ] Payment integration
- [ ] Email notifications
- [ ] Policy transfer functionality
- [ ] Analytics dashboard
- [ ] Multi-language support

### Performance
- [ ] Add service worker for offline support
- [ ] Implement caching strategies
- [ ] Optimize 3D rendering performance
- [ ] Add performance monitoring

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Design inspired by Skyscanner
- Built with Next.js, React, and Three.js
- Web3 integration powered by Wagmi and RainbowKit

---

**Note**: This is a frontend application with mock data. Connect to Django REST API and Web3 smart contracts for full functionality.
