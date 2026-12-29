// Converted from Stitch screen: payment_proceed_desktop/code.html
import { Link } from 'react-router-dom';

export default function PaymentProceed() {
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
            Step 2 of 2 · Demo Checkout
          </span>
        </div>
      </header>
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <section className="md:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm flex flex-col gap-5">
          <div className="p-3.5 rounded bg-light-surface-variant text-light-primary text-body-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-title-md">
              info
            </span>
            {' '}
            <span>
              Safe Demo Payment Flow — No real card or bank credentials are collected or stored.
            </span>
          </div>
          <h1 className="font-headline text-headline-md">
            Choose Demo Payment Method
          </h1>
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3 p-3.5 rounded border border-light-primary bg-light-surface-variant/30 cursor-pointer">
              <input type="radio" name="method" defaultChecked className="text-light-primary" />
              <div>
                <p className="font-title text-title-md">
                  JazzCash / Easypaisa (Demo)
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Simulated mobile wallet confirmation (+92 3XX XXXXXXX)
                </p>
              </div>
            </label>
            {' '}
            <label className="flex items-center gap-3 p-3.5 rounded border border-light-outline-variant cursor-pointer">
              <input type="radio" name="method" className="text-light-primary" />
              <div>
                <p className="font-title text-title-md">
                  University Fee Voucher (Demo)
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Generate a campus challan reference for society desk verification
                </p>
              </div>
            </label>
          </div>
          <button type="button" className="w-full py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer">
            Confirm Demo Registration (PKR 1,200)
          </button>
        </section>
        <aside className="md:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 shadow-sm flex flex-col gap-3">
          <h2 className="font-title text-title-lg">
            Pass Summary
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            FAST Softec '26 · FAST-NUCES Lahore
          </p>
          <div className="pt-3 border-t border-light-outline-variant flex justify-between font-title text-title-lg">
            <span>
              Total
            </span>
            {' '}
            <span className="text-light-primary tabular-nums">
              PKR 1,200
            </span>
          </div>
        </aside>
      </main>
    </div>
  );
}
