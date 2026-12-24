import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

const API = 'https://node-base-22410036.wasmer.app/store';

export default function Products() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('default');

  async function loadProducts() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API + '/products');

      if (!response.ok) {
        setError('Server returned an error while loading products.');
        setLoading(false);
        return;
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (err) {
      setError('Could not reach the server on localhost:5000.');
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  let filtered = [];

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const productName = (product.name || '').toLowerCase();
    const search = searchText.toLowerCase();

    if (productName.includes(search)) {
      filtered.push(product);
    }
  }

  if (sortBy === 'price-asc') {
    filtered.sort(function (a, b) {
      return Number(a.price) - Number(b.price);
    });
  } else if (sortBy === 'price-desc') {
    filtered.sort(function (a, b) {
      return Number(b.price) - Number(a.price);
    });
  } else if (sortBy === 'stock') {
    filtered.sort(function (a, b) {
      return Number(b.stock) - Number(a.stock);
    });
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-12">

        <div className="border-b border-zinc-800 pb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-yellow-400">
            Catalog
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">
            Explore Our Products
          </h1>
          <p className="mt-3 max-w-xl text-sm text-zinc-400">
            Browse the full catalog, check live stock, and find exactly what you need.
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm text-zinc-400">
              {loading ? 'Loading catalog...' : 'Showing ' + filtered.length + ' product' + (filtered.length === 1 ? '' : 's')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by name..."
              className="h-10 w-56 rounded-md border border-zinc-700 bg-zinc-900 px-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-yellow-400"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-10 rounded-md border border-zinc-700 bg-zinc-900 px-3 text-sm text-zinc-100 outline-none focus:border-yellow-400"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="stock">Stock: Most Available</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="mt-8 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {loading && (
          <div className="mt-10 text-sm text-zinc-500">
            Loading products...
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="mt-10 rounded-xl border border-zinc-800 bg-zinc-900 px-6 py-16 text-center">
            <p className="text-base font-medium text-zinc-200">No products found</p>
            <p className="mt-2 text-sm text-zinc-500">
              {searchText ? 'Nothing matches "' + searchText + '".' : 'The catalog is empty right now.'}
            </p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(function (product) {
              return <ProductCard key={product.id} product={product} />;
            })}
          </div>
        )}

      </div>
    </main>
  );
}