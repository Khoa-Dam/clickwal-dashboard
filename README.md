# ClickWal Frontend

Modern React frontend for ClickWal - Deploy to Walrus in One Click.

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

</div>

---

## ✨ Features

- 🔐 **GitHub OAuth** - Secure authentication with GitHub
- 📦 **Project Management** - Create, manage, and deploy projects
- 🚀 **Deployment Dashboard** - Real-time deployment status and logs
- 🌐 **Preview URLs** - Multiple preview options (Walrus, Backend Proxy, SuiNS)
- 🏷️ **SuiNS Integration** - Verify and attach `.sui` domains
- 💼 **Wallet Connection** - Connect Sui wallet for domain verification
- 🔒 **Seal Encryption** - Deploy encrypted sites with access control
- 📊 **Analytics** - Deployment statistics and project overview
- ⚡ **Real-time Updates** - Live deployment status with React Query

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm
- Sui Wallet extension (for wallet features)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
# Build optimized production bundle
pnpm build

# Preview production build
pnpm preview
```

---

## 🛠️ Tech Stack

### Core
- **React 18** - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool & Dev Server

### State Management
- **Zustand** - Global state (authentication)
- **React Query** - Server state & caching
- **React Router** - Client-side routing

### UI & Styling
- **TailwindCSS v4** - Utility-first CSS
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library
- **class-variance-authority** - Component variants

### Blockchain Integration
- **@mysten/dapp-kit** - Sui wallet integration
- **@mysten/sui** - Sui blockchain SDK
- **@mysten/seal** - Seal encryption for private sites

### HTTP Client
- **Axios** - API client with interceptors

---

## 📁 Project Structure

```
ClickWal-Frontend/
├── src/
│   ├── api/              # API client functions
│   │   ├── auth.ts       # Authentication endpoints
│   │   ├── client.ts     # Axios instance
│   │   ├── deployments.ts
│   │   ├── github.ts
│   │   ├── projects.ts
│   │   ├── preview.ts
│   │   └── suins.ts
│   │
│   ├── components/        # Reusable components
│   │   ├── SuiNSDomainAttach.tsx
│   │   ├── WalletConnection.tsx
│   │   └── ui/           # Radix UI components
│   │
│   ├── hooks/            # Custom React hooks
│   │   ├── useDeployments.ts
│   │   ├── useGithub.ts
│   │   ├── usePreview.ts
│   │   ├── useProjects.ts
│   │   └── useSeal.ts
│   │
│   ├── layouts/          # Layout components
│   │   └── DashboardLayout.tsx
│   │
│   ├── pages/            # Page components
│   │   ├── AuthCallback.tsx
│   │   ├── Dashboard.tsx
│   │   ├── DeploymentDetail.tsx
│   │   ├── EncryptedSiteViewer.tsx
│   │   ├── Login.tsx
│   │   ├── NewProject.tsx
│   │   ├── ProjectDetail.tsx
│   │   ├── Projects.tsx
│   │   └── Settings.tsx
│   │
│   ├── stores/           # Zustand stores
│   │   └── auth.ts
│   │
│   ├── types/             # TypeScript types
│   │   └── index.ts
│   │
│   ├── lib/               # Utilities
│   │   └── utils.ts
│   │
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
│
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## 🎨 Pages & Features

### **Authentication**
- **Login** (`/login`) - GitHub OAuth login
- **Auth Callback** (`/auth/callback`) - OAuth callback handler

### **Dashboard** (`/`)
- Project statistics
- Recent deployments
- Quick actions

### **Projects**
- **Projects List** (`/projects`) - View all projects
- **Project Detail** (`/projects/:id`) - Project overview and settings
- **New Project** (`/projects/new`) - Create new project wizard

### **Deployments**
- **Deployment Detail** (`/deployments/:id`) - Build logs, status, preview links

### **Settings** (`/settings`)
- Platform status
- CLI availability check
- Network configuration

### **Encrypted Sites** (`/view/:blobId`)
- Public route for viewing Seal-encrypted sites
- Access control via Sui blockchain

---

## 🔧 Configuration

### Environment Variables

Create `.env` file:

```env
# API URL
VITE_API_URL=http://localhost:3001/api

# Sui Network (optional, defaults to testnet)
VITE_SUI_NETWORK=testnet
```

### API Client

The API client is configured in `src/api/client.ts`:

```typescript
// Automatically adds auth token to requests
// Handles 401 errors and redirects to login
```

---

## 🔐 Authentication Flow

1. User clicks "Login with GitHub"
2. Redirects to GitHub OAuth
3. GitHub redirects back to `/auth/callback`
4. Backend exchanges code for token
5. Token stored in localStorage
6. User data fetched and stored in Zustand

### Auth Store

```typescript
// src/stores/auth.ts
const { token, user, isAuthenticated, loginWithGithub, logout } = useAuthStore();
```

---

## 💼 Wallet Integration

### Wallet Connection

The `WalletConnection` component is integrated in `DashboardLayout`:

```typescript
// Automatically handles:
// - Wallet installation prompt
// - Connection flow
// - Disconnect
// - Address display
```

### SuiNS Domain Verification

```typescript
// Connect wallet → Verify domain ownership → Attach to project
<SuiNSDomainAttach
  projectId={project.id}
  objectId={walrusObjectId}
  network={project.network}
/>
```

---

## 🔒 Seal Encryption

### Encrypted Site Deployment

1. Enable "Private Site" option when creating project
2. Deploy with Seal encryption
3. Access control via Sui Move contracts
4. View encrypted sites at `/view/:blobId`

### Seal Integration

```typescript
// src/hooks/useSeal.ts
const { encryptSite, decryptSite, checkAccess } = useSeal();
```

---

## 📊 Data Fetching

### React Query Hooks

All data fetching uses React Query for caching and real-time updates:

```typescript
// Projects
const { data: projects, isLoading } = useProjects();

// Deployments
const { data: deployments } = useDeployments();

// GitHub repos
const { data: repos } = useGithub();
```

### Query Configuration

```typescript
// src/main.tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
```

---

## 🎨 Styling

### TailwindCSS v4

Global styles and CSS variables in `src/index.css`:

```css
:root {
  --background: #0a0a0f;
  --foreground: #fafafa;
  --primary: #06b6d4;
  /* ... */
}
```

### Component Styling

- Utility classes with TailwindCSS
- Radix UI components for accessibility
- Dark theme by default

---

## 🚀 Deployment

### Build for Production

```bash
pnpm build
```

Output will be in `dist/` directory.

### Deploy Options

1. **Vercel** (Recommended)
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Netlify**
   - Drag & drop `dist/` folder
   - Or connect GitHub repo

3. **GitHub Pages**
   ```bash
   # Update vite.config.ts base path
   # Deploy dist/ to gh-pages branch
   ```

4. **Walrus** (Meta!)
   - Deploy ClickWal frontend using ClickWal itself!

---

## 🔄 State Management

### Global State (Zustand)

```typescript
// Authentication state
const authStore = useAuthStore();
```

### Server State (React Query)

```typescript
// Cached API responses
// Automatic refetching
// Optimistic updates
```

### Local State (React)

```typescript
// Component-specific state
const [isOpen, setIsOpen] = useState(false);
```

---

## 🧪 Development

### Available Scripts

```bash
# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Lint code
pnpm lint
```

### Development Tips

1. **Hot Module Replacement** - Changes reflect instantly
2. **TypeScript** - Full type safety
3. **ESLint** - Code quality checks
4. **React DevTools** - Debug components

---

## 📱 Responsive Design

The app is fully responsive:

- **Desktop** - Full navigation sidebar
- **Tablet** - Collapsible sidebar
- **Mobile** - Hamburger menu

---

## 🔗 API Integration

### Endpoints

All API calls go through `src/api/client.ts`:

- **Auth**: `/api/auth/*`
- **Projects**: `/api/projects/*`
- **Deployments**: `/api/deployments/*`
- **Preview**: `/api/preview/*`
- **SuiNS**: `/api/suins/*`

### Error Handling

```typescript
// Automatic 401 handling → redirect to login
// Error messages displayed to user
// Retry logic for failed requests
```

---

## 🎯 Key Features

### 1. Project Management
- Create projects from GitHub repos
- Configure build settings
- Support for multiple frameworks (Vite, Next.js, CRA, etc.)

### 2. Deployment Tracking
- Real-time build logs
- Deployment status updates
- Multiple preview URLs

### 3. SuiNS Integration
- Domain ownership verification
- Manual attachment instructions
- Domain display

### 4. Seal Encryption
- Private site deployment
- Access control via Sui
- Encrypted site viewer

### 5. Wallet Connection
- Sui wallet integration
- Address display
- Network switching

---

## 🐛 Troubleshooting

### Common Issues

**1. API Connection Failed**
- Check `VITE_API_URL` in `.env`
- Ensure backend is running
- Check CORS settings

**2. Wallet Not Connecting**
- Install Sui Wallet extension
- Check network configuration
- Clear browser cache

**3. Build Errors**
- Check Node.js version (18+)
- Clear `node_modules` and reinstall
- Check TypeScript errors

---

## 📝 License

MIT License - see [LICENSE](../LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Mysten Labs](https://mystenlabs.com/) - Sui Network & Walrus
- [SuiNS](https://suins.io/) - Decentralized naming service
- [Radix UI](https://www.radix-ui.com/) - Accessible components
- [React Query](https://tanstack.com/query) - Data fetching

---

<div align="center">

**Built with ❤️ for the Sui Ecosystem**

[⬆ Back to top](#clickwal-frontend)

</div>
