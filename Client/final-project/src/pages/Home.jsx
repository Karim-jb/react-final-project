import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
   
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="grid items-center gap-12 md:grid-cols-2">
           
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-yellow-400">
                New Season · 2026
              </p>

              <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-zinc-100 md:text-6xl">
                Everything you need.
                <br />
                <span className="text-yellow-400">Nothing you don't.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-zinc-400">
                A clean, hand-picked collection of products — fast, simple, and
                built for the way you shop.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex h-12 items-center justify-center rounded-md bg-yellow-400 px-7 text-sm font-semibold text-zinc-950 transition-colors hover:bg-yellow-300"
                >
                  Browse Products
                </Link>
                <Link
                  to="/register"
                  className="inline-flex h-12 items-center justify-center rounded-md border border-zinc-700 px-7 text-sm font-medium text-zinc-300 transition-colors hover:border-yellow-400 hover:text-yellow-400"
                >
                  Create Account
                </Link>
              </div>

              <div className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-zinc-800 pt-8">
                <div>
                  <p className="text-2xl font-semibold text-zinc-100">24/7</p>
                  <p className="mt-1 text-xs text-zinc-500">Store Access</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-zinc-100">100%</p>
                  <p className="mt-1 text-xs text-zinc-500">Clean Catalog</p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-zinc-100">1 Page</p>
                  <p className="mt-1 text-xs text-zinc-500">Admin Control</p>
                </div>
              </div>
            </div>

            <div className="relative hidden md:block">
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-yellow-400/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-2">
                <img
                  src="ecommerce.jpg"
                  alt="Store showcase"
                  className="h-[420px] w-full rounded-xl object-cover"
                />
              </div>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3">
                <span className="text-xs text-zinc-400">Curated catalog</span>
                <span className="text-xs font-medium text-yellow-400">
                  2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
  
      <section className="border-b border-zinc-800 bg-zinc-900">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">
                Browse
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-100">
                Shop by category
              </h2>
            </div>
            <Link
              to="/products"
              className="text-sm font-medium text-zinc-400 hover:text-yellow-400"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Electronics" },
              { name: "Accessories" },
              { name: "Home & Living" },
              { name: "Lifestyle" },
            ].map((cat) => (
              <Link
                key={cat.name}
                to="/products"
                className="group flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-6 transition-colors hover:border-yellow-400/50"
              >
                <div className="mb-12 flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors group-hover:border-yellow-400/40 group-hover:bg-yellow-400/10 group-hover:text-yellow-400">
                  →
                </div>

                <div>
                  <h3 className="text-base font-semibold text-zinc-100 transition-colors group-hover:text-yellow-400">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500">
                    Explore collection
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-800">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">
              Why STORE
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-100">
              Built simple, on purpose.
            </h2>
            <p className="mt-4 text-base text-zinc-400">
              No noise, no endless menus. Just the products and the tools to
              manage them.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8">
              <p className="text-3xl font-semibold text-yellow-400">01</p>
              <h3 className="mt-4 text-lg font-semibold text-zinc-100">
                Clean Catalog
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Every product is listed clearly with price and stock — no
                clutter, no confusion.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8">
              <p className="text-3xl font-semibold text-yellow-400">02</p>
              <h3 className="mt-4 text-lg font-semibold text-zinc-100">
                Simple Account
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Sign up in seconds and access the store immediately — one form,
                two modes.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8">
              <p className="text-3xl font-semibold text-yellow-400">03</p>
              <h3 className="mt-4 text-lg font-semibold text-zinc-100">
                Managed Store
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Admins control products and customers from one single dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-800 bg-zinc-900">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">
                Featured
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-100">
                A store that gets out of your way.
              </h2>
              <p className="mt-4 text-base text-zinc-400">
                Open the catalog, find what you need, and go. The interface
                stays quiet so the products can speak.
              </p>
              <Link
                to="/products"
                className="mt-8 inline-flex h-11 items-center justify-center rounded-md bg-yellow-400 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-yellow-300"
              >
                Explore Catalog
              </Link>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <span className="text-sm text-zinc-400">Product list</span>
                  <span className="text-sm font-medium text-yellow-400">
                    Live
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <span className="text-sm text-zinc-400">Stock tracking</span>
                  <span className="text-sm font-medium text-zinc-100">
                    Automatic
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <span className="text-sm text-zinc-400">Admin panel</span>
                  <span className="text-sm font-medium text-zinc-100">
                    One page
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-zinc-400">
                    Customer management
                  </span>
                  <span className="text-sm font-medium text-zinc-100">
                    Included
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-800">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">
              What people say
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-100">
              Loved by shoppers and admins.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <p className="text-sm leading-relaxed text-zinc-300">
                "Finally a store that doesn't make me click through ten pages to
                find a price."
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 text-xs font-semibold text-zinc-950">
                  A
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-100">Alex M.</p>
                  <p className="text-xs text-zinc-500">Customer</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <p className="text-sm leading-relaxed text-zinc-300">
                "Managing products and customers from one page is exactly what I
                needed."
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 text-xs font-semibold text-zinc-950">
                  S
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-100">Sarah K.</p>
                  <p className="text-xs text-zinc-500">Store Admin</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <p className="text-sm leading-relaxed text-zinc-300">
                "Clean, dark, and fast. It just feels right."
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 text-xs font-semibold text-zinc-950">
                  J
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-100">Jordan P.</p>
                  <p className="text-xs text-zinc-500">Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-zinc-800 bg-zinc-900">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <div className="mb-10 text-center">
            <p className="text-sm font-medium uppercase tracking-widest text-yellow-400">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-100">
              Common questions
            </h2>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="text-base font-semibold text-zinc-100">
                Do I need an account to browse?
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                No — you can browse the product catalog freely. An account is
                only needed when you're ready to join the store.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="text-base font-semibold text-zinc-100">
                How do admins manage products?
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Admins log in once and get access to a single dashboard where
                they can add, edit, and delete products and customers.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
              <h3 className="text-base font-semibold text-zinc-100">
                Is stock updated automatically?
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Yes — stock counts are stored with each product and shown
                clearly in the catalog.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 px-8 py-14 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-100">
            Ready to see what's in store?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-zinc-400">
            Head to the products page and explore the full catalog.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex h-11 items-center justify-center rounded-md bg-yellow-400 px-6 text-sm font-semibold text-zinc-950 transition-colors hover:bg-yellow-300"
            >
              View Products
            </Link>
            <Link
              to="/register"
              className="inline-flex h-11 items-center justify-center rounded-md border border-zinc-700 px-6 text-sm font-medium text-zinc-300 transition-colors hover:border-yellow-400 hover:text-yellow-400"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
