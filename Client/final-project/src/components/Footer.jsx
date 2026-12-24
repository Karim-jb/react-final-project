import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-800 bg-zinc-950 text-zinc-100">

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

      <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[600px] -translate-x-1/2 rounded-full bg-yellow-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-10">

        <div className="flex flex-col justify-between gap-10 border-b border-zinc-800 pb-12 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-yellow-400">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
              STORE · 2026
            </p>
            <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight tracking-tight text-zinc-100 md:text-4xl">
              Everything you need.
              <br />
              <span className="text-yellow-400">Nothing you don't.</span>
            </h2>
          </div>

          <Link
            to="/products"
            className="inline-flex h-12 w-fit items-center justify-center rounded-md bg-yellow-400 px-7 text-sm font-semibold text-zinc-950 transition-colors hover:bg-yellow-300"
          >
            Browse Products
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <Link to="/" className="text-lg font-semibold tracking-tight text-zinc-100">
              Xbuy<span className="text-yellow-400">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-500">
              CSCI426 Final Project - React E-commerce Store
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Xbuy
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/" className="text-zinc-300 transition-colors hover:text-yellow-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-zinc-300 transition-colors hover:text-yellow-400">
                  Products
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Account
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/register" className="text-zinc-300 transition-colors hover:text-yellow-400">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-zinc-300 transition-colors hover:text-yellow-400">
                  Sign up
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Admin
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/admin" className="text-zinc-300 transition-colors hover:text-yellow-400">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-6 text-xs text-zinc-600 sm:flex-row">
          <p>© 2026 Xbuy. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
            Lebanese international University
          </p>
        </div>

      </div>

    </footer>
  );
}