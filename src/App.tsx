import { IdentityHeader } from './components/IdentityHeader';
import { LinkList } from './components/LinkList';

export function App() {
  return (
    <div className="clay-environment relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-3.5 py-8 sm:px-6 sm:py-10">
      {/* Subtle organic sculpted pastel clay shapes in the background */}
      <div
        className="clay-orb clay-orb--purple pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full"
        aria-hidden="true"
      />
      <div
        className="clay-orb clay-orb--cyan pointer-events-none absolute top-1/4 -right-20 h-60 w-60 rounded-full"
        aria-hidden="true"
      />
      <div
        className="clay-orb clay-orb--pink pointer-events-none absolute -bottom-20 left-1/4 h-52 w-52 rounded-full"
        aria-hidden="true"
      />

      {/* Main inflated clay digital business card */}
      <main
        className="clay-main-card card-enter relative z-10 w-full max-w-[448px] rounded-[40px] px-4 py-8 sm:px-7 sm:py-9"
        style={{
          paddingTop: 'max(2rem, env(safe-area-inset-top))',
          paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
        }}
      >
        <IdentityHeader />

        {/* Subtle recessed clay divider */}
        <div
          className="my-7 h-[3px] w-full rounded-full bg-[#EAE6FD] shadow-[inset_1px_1px_2px_rgba(167,158,218,0.45),0_1px_0_rgba(255,255,255,0.9)]"
          aria-hidden="true"
        />

        <LinkList />

        <footer className="mt-7 text-center">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[var(--text-secondary)]">
            Digital Business Card
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
