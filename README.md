# Loan App

A comprehensive React Native mobile application built with Expo for loan management, featuring KYC verification, e-signing, loan eligibility checking, and repayment tracking.

## 📱 Features

- **Authentication & Authorization**
  - User sign-up and sign-in
  - Password recovery and reset
  - OTP verification with automatic SMS reading
  - Secure session management with Redux Persist

- **KYC (Know Your Customer)**
  - Aadhaar verification
  - PAN card verification
  - Address verification
  - Reference information collection
  - Document image capture and upload

- **Loan Management**
  - Loan eligibility checking
  - Browse available loan offers
  - Apply for loans
  - Real-time loan status tracking
  - Repayment management

- **Account Management**
  - User profile editing
  - Bank account details
  - Transaction history

- **E-Signature**
  - Digital document signing
  - Secure signature capture

- **Additional Features**
  - Dark/Light theme support
  - Real-time socket.io integration
  - Face detection for verification
  - Camera and media library access
  - Responsive UI with Native Base

## 🛠️ Tech Stack

- **Framework:** React Native with Expo (SDK 49)
- **Language:** TypeScript
- **Navigation:** React Navigation 6
- **State Management:** Redux Toolkit with Redux Persist
- **UI Library:** Native Base
- **HTTP Client:** Axios
- **Real-time:** Socket.io Client
- **Storage:** AsyncStorage
- **Camera/Media:** Expo Camera, Image Picker, Media Library
- **Other:** React Native Reanimated, Gesture Handler

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Studio (for Android development)
- EAS CLI (for builds and updates)

## 🚀 Getting Started

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd loan-app
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables (create necessary config files if needed)

### Development

Start the development server:

```bash
npm run dev
# or
npm start
```

Run on specific platforms:

```bash
# Android
npm run android

# iOS
npm run ios

# Web
npm run web
```

### Production

Start in production mode:

```bash
npm run start:production
```

## 📁 Project Structure

```
loan-app/
├── src/
│   ├── assets/           # Images and static assets
│   ├── components/       # Reusable components
│   │   ├── GradientButton.tsx
│   │   ├── Header.tsx
│   │   └── PaginationItem.tsx
│   ├── config/           # Configuration files
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Core libraries and utilities
│   │   ├── api/          # API endpoints and models
│   │   │   ├── auth/
│   │   │   ├── kyc/
│   │   │   └── loan/
│   │   ├── axios/        # HTTP client configuration
│   │   ├── redux/        # Redux store and reducers
│   │   ├── storage/      # Storage utilities
│   │   └── theme/        # Theme configuration
│   ├── navigation/       # Navigation setup
│   │   ├── Client.tsx    # Authenticated user navigation
│   │   ├── Guest.tsx     # Guest user navigation
│   │   └── types.tsx     # Navigation types
│   ├── plugins/          # Expo plugins
│   ├── screens/          # Application screens
│   │   ├── Auth/         # Authentication screens
│   │   ├── KYC/          # KYC verification screens
│   │   ├── Loan/         # Loan management screens
│   │   ├── Home/         # Home screen
│   │   ├── Account/      # Account management
│   │   ├── ESign/        # E-signature screen
│   │   ├── Offers/       # Loan offers screen
│   │   └── RePayment/    # Repayment screens
│   ├── socket/           # Socket.io configuration
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Utility functions
├── App.tsx               # Root component
├── app.json              # Expo configuration
├── package.json          # Dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm start` - Start Expo dev client
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run typecheck` - Run TypeScript type checking
- `npm test` - Run tests
- `npm run publish` - Publish EAS update

## 🔐 Permissions

### Android
- READ_EXTERNAL_STORAGE
- WRITE_EXTERNAL_STORAGE
- ACCESS_MEDIA_LOCATION
- RECORD_AUDIO
- READ_SMS
- RECEIVE_SMS

### iOS
- NSPhotoLibraryUsageDescription
- NSPhotoLibraryAddUsageDescription
- Camera access
- Media library access

## 🎨 Theming

The app supports both light and dark modes, automatically adapting to the system preference. Theme configuration can be found in `src/lib/theme/`.

## 🔄 State Management

Redux Toolkit is used for state management with the following features:
- Persistent authentication state
- Type-safe selectors and dispatchers
- AsyncStorage integration for data persistence

## 📡 API Integration

API endpoints are organized by feature:
- **Auth:** Sign-in, sign-up, password management
- **KYC:** Document verification endpoints
- **Loan:** Loan applications, offers, and repayment

## 📱 Build & Deployment

This project uses EAS (Expo Application Services) for building and deployment.

Build the app:
```bash
eas build --platform android
# or
eas build --platform ios
```

Publish updates:
```bash
npm run publish
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
