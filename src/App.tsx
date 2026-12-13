import { IdentityHeader } from './components/IdentityHeader';
import { LinkList } from './components/LinkList';

export function App() {
  return (
    <div className="clay-environment relative flex min-h-svh w-full flex-col items-center justify-center px-3 py-2.5 sm:px-6 sm:py-5">
      {/* Subtle organic sculpted pastel clay shapes clipped to background layer */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="clay-orb clay-orb--purple absolute -top-16 -left-16 h-48 w-48 rounded-full sm:h-56 sm:w-56" />
        <div className="clay-orb clay-orb--cyan absolute top-1/4 -right-20 h-52 w-52 rounded-full sm:h-60 sm:w-60" />
        <div className="clay-orb clay-orb--pink absolute -bottom-20 left-1/4 h-44 w-44 rounded-full sm:h-52 sm:w-52" />
      </div>

      {/* Main inflated clay digital business card */}
      <main className="clay-main-card card-enter relative z-10 w-full max-w-[440px] rounded-[32px] px-4 py-4 sm:rounded-[40px] sm:px-7 sm:py-6">
        <IdentityHeader />

        {/* Subtle recessed clay divider */}
        <div
          className="my-3 h-[2px] w-full rounded-full bg-[#EAE6FD] shadow-[inset_1px_1px_2px_rgba(167,158,218,0.42),0_1px_0_rgba(255,255,255,0.9)] sm:my-6 sm:h-[3px]"
          aria-hidden="true"
        />

        <LinkList />

        <footer className="mt-3 text-center sm:mt-6">
          <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[var(--text-secondary)]">
            Digital Business Card
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
