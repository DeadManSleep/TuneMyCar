@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 222 16% 7%;
    --foreground: 210 20% 96%;

    --card: 222 14% 12%;
    --card-foreground: 210 20% 96%;

    --popover: 222 16% 9%;
    --popover-foreground: 210 20% 96%;

    --primary: 216 100% 60%;
    --primary-foreground: 0 0% 100%;

    --secondary: 222 14% 16%;
    --secondary-foreground: 210 20% 96%;

    --muted: 222 14% 16%;
    --muted-foreground: 215 16% 60%;

    --accent: 216 100% 60%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 72% 56%;
    --destructive-foreground: 0 0% 100%;

    --success: 152 60% 48%;
    --success-foreground: 0 0% 100%;

    --warning: 38 92% 55%;
    --warning-foreground: 0 0% 10%;

    --border: 222 14% 20%;
    --input: 222 14% 18%;
    --ring: 216 100% 60%;

    --chart-1: 216 100% 60%;
    --chart-2: 152 60% 48%;
    --chart-3: 38 92% 55%;
    --chart-4: 280 65% 65%;
    --chart-5: 340 75% 60%;

    --radius: 1.25rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  html,
  body {
    @apply bg-background text-foreground;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
  body {
    background-color: #0f1115;
    background-image:
      radial-gradient(60rem 60rem at 80% -10%, hsl(216 100% 60% / 0.12), transparent 60%),
      radial-gradient(50rem 50rem at -10% 10%, hsl(216 100% 60% / 0.08), transparent 55%);
    background-attachment: fixed;
    min-height: 100dvh;
  }
}

@layer utilities {
  .glass {
    background: rgba(26, 29, 36, 0.6);
    backdrop-filter: blur(18px) saturate(140%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
    border: 1px solid rgba(255, 255, 255, 0.06);
  }
  .glass-strong {
    background: rgba(26, 29, 36, 0.85);
    backdrop-filter: blur(24px) saturate(160%);
    -webkit-backdrop-filter: blur(24px) saturate(160%);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  .text-balance {
    text-wrap: balance;
  }
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .safe-bottom {
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  .safe-top {
    padding-top: env(safe-area-inset-top, 0px);
  }
}
