# Gemini Hackathon Project

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app), featuring a FastAPI backend with Ollama integration.

## Getting Started

### Frontend (Next.js)

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

### Backend (FastAPI + Ollama)

The backend is located in the `backend/` directory and built with FastAPI. To run it locally:

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend serves on [http://localhost:8000](http://localhost:8000).

## Architecture

- **Frontend**: Next.js application in the root directory
- **Backend**: FastAPI application in the `backend/` directory
- **AI Integration**: Ollama integration for AI capabilities
- **Deployment**: Frontend on Vercel, Backend on Railway

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel (Frontend)

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Deploy on Railway (Backend)

The backend can be deployed on [Railway](https://railway.app). Connect your GitHub repository to Railway and:

1. Railway will automatically detect this as a Python application
2. Set the `OLLAMA_URL` environment variable in Railway dashboard
3. Deploy!

Check out our [Railway documentation](https://docs.railway.app/) for more details.
