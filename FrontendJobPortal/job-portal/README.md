# JobHook Frontend (`job-portal`)

React + TypeScript + Vite + Tailwind CSS + Mantine UI v9 frontend for the **JobHook Job Portal**.

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite development server on `http://localhost:3000` |
| `npm run build` | Builds production static bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` bundle locally |
| `npm run typecheck` | Runs TypeScript compiler checks (`tsc --noEmit`) |

## Environment Configuration

Copy `.env.example` to `.env` and point `VITE_API_URL` to your backend server:

```env
VITE_API_URL=http://localhost:8080
```

## SPA Routing on Deployment

- **Vercel**: Configured via `vercel.json`
- **Netlify / Cloudflare Pages / Render**: Configured via `public/_redirects`

See the root [README.md](../../README.md) for full-stack and backend setup instructions.
