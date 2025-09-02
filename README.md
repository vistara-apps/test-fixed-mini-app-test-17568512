# Test Fixed Mini App

A Base Mini App with Farcaster integration built with Next.js.

## Overview

Test Fixed Mini App is a social application that integrates with Farcaster, allowing users to connect, share content, and interact with other users in the Farcaster ecosystem.

## Features

- **Farcaster Authentication**: Connect seamlessly with your Farcaster account
- **Social Feed**: View and interact with casts from the Farcaster community
- **Cast Creation**: Create and share your thoughts with the community
- **User Profiles**: Customize your profile and view other users' profiles
- **Explore**: Discover trending topics and suggested users to follow

## Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS
- **State Management**: React Query
- **Authentication**: Farcaster Mini App SDK
- **Database**: Vercel KV (Redis)
- **Hosting**: Vercel

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn
- Farcaster account

### Installation

1. Clone the repository:

```bash
git clone https://github.com/vistara-apps/test-fixed-mini-app-test-17568512.git
cd test-fixed-mini-app-test-17568512
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Create a `.env.local` file with the following variables:

```
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key
KV_URL=your_vercel_kv_url
KV_REST_API_TOKEN=your_vercel_kv_token
KV_REST_API_READ_ONLY_TOKEN=your_vercel_kv_read_only_token
```

4. Run the development server:

```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Documentation

- [Product Requirements Document](docs/PRD.md)
- [Technical Specification](docs/TECHNICAL_SPEC.md)
- [UI/UX Requirements](docs/UI_UX_REQUIREMENTS.md)
- [Business Logic](docs/BUSINESS_LOGIC.md)
- [API Documentation](docs/api/README.md)

## Deployment

The application is automatically deployed to Vercel when changes are pushed to the main branch.

### Manual Deployment

To deploy manually:

```bash
npm run build
# or
yarn build
```

Then deploy the `.next` directory to your hosting provider.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- [Farcaster](https://www.farcaster.xyz/) for the social protocol
- [Base](https://base.org/) for the Mini App platform
- [Next.js](https://nextjs.org/) for the React framework
- [Tailwind CSS](https://tailwindcss.com/) for the styling
- [Vercel](https://vercel.com/) for hosting and KV storage

