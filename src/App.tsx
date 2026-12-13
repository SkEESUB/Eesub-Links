import { IdentityHeader } from './components/IdentityHeader';
import { LinkList } from './components/LinkList';

export function App() {
  return (
    <div className="ambient-backdrop relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-3.5 py-8 sm:px-6 sm:py-10">
      {/* Faint blurred ambient light orbs in the background */}
      <div
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[rgba(155,92,255,0.2)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 -right-24 h-72 w-72 rounded-full bg-[rgba(0,217,255,0.16)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[rgba(255,77,157,0.12)] blur-3xl"
        aria-hidden="true"
      />

      {/* Central white glass-like identity card */}
      <main
        className="card-enter relative z-10 w-full max-w-[448px] rounded-[34px] border border-white/85 bg-white/64 px-4 py-8 shadow-[var(--shadow-card)] backdrop-blur-xl sm:px-7 sm:py-9"
        style={{
          paddingTop: 'max(2rem, env(safe-area-inset-top))',
          paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
        }}
      >
        <IdentityHeader />

        <div className="my-7 h-px w-full bg-gradient-to-r from-transparent via-[rgba(155,92,255,0.2)] to-transparent" />

        <LinkList />

        <footer className="mt-7 text-center">
          <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--text-muted)]">
            Digital Business Card
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
