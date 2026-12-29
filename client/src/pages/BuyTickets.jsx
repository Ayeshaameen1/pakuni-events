// Converted from Stitch screen: buy_tickets_desktop/code.html
import { Link } from 'react-router-dom';

export default function BuyTickets() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-light-primary text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-md">
                school
              </span>
            </div>
            <span className="font-headline text-title-lg">
              PakUni Events
            </span>
          </Link>
          {' '}
          <span className="font-label text-label-md text-light-primary">
            Step 1 of 2 · Select Passes
          </span>
        </div>
      </header>
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm flex flex-col gap-5">
          <h1 className="font-headline text-headline-md">
            Select Your Pass — FAST Softec '26
          </h1>
          <div className="p-4 rounded border border-light-primary bg-light-surface-variant/30 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-title text-title-md">
                Standard Student Delegate Pass
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Includes competition entry, lunch box, and e-certificate.
              </p>
            </div>
            <span className="font-headline text-title-lg text-light-primary tabular-nums">
              PKR 1,200
            </span>
          </div>
          <div className="p-4 rounded border border-light-outline-variant flex items-center justify-between gap-4">
            <div>
              <h2 className="font-title text-title-md">
                Team Pass (3 Members)
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Group entry for Hackathon or Competitive Programming.
              </p>
            </div>
            <span className="font-headline text-title-lg text-light-primary tabular-nums">
              PKR 3,200
            </span>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md">
              Attendee University
            </span>
            {' '}
            <input type="text" defaultValue="UMT Lahore" className="px-3.5 py-2.5 rounded border border-light-outline-variant text-body-md" />
          </label>
        </section>
        <aside className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-title text-title-lg">
            Order Summary
          </h2>
          <div className="flex justify-between text-body-md">
            <span>
              1 × Student Delegate Pass
            </span>
            <span className="tabular-nums">
              PKR 1,200
            </span>
          </div>
          <div className="flex justify-between text-body-md">
            <span>
              Platform Fee
            </span>
            <span className="tabular-nums">
              PKR 0
            </span>
          </div>
          <div className="pt-3 border-t border-light-outline-variant flex justify-between font-title text-title-lg">
            <span>
              Total
            </span>
            {' '}
            <span className="text-light-primary tabular-nums">
              PKR 1,200
            </span>
          </div>
          <Link to="/payment" className="w-full py-3 rounded bg-light-primary text-light-on-primary text-center font-label text-label-lg hover:bg-light-primary-container">
            Proceed to Payment
          </Link>
        </aside>
      </main>
    </div>
  );
}
