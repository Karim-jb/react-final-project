import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const stock = Number(product.stock);

  let badgeText = stock + ' in stock';
  let badgeClass = 'bg-zinc-900/90 text-zinc-300 border-zinc-700';

  if (stock <= 0) {
    badgeText = 'Out of stock';
    badgeClass = 'bg-red-950/90 text-red-400 border-red-500/30';
  } else if (stock <= 5) {
    badgeText = 'Only ' + stock + ' left';
    badgeClass = 'bg-yellow-950/90 text-yellow-400 border-yellow-400/30';
  }

  let priceText = '$0.00';
  if (product.price !== undefined && product.price !== null) {
    priceText = '$' + Number(product.price).toFixed(2);
  }

  return (
    <Link to={'/products/' + product.id} className="block">
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/40 hover:shadow-[0_10px_30px_-10px_rgba(250,204,21,0.15)]">

      <span className="absolute left-0 top-0 h-full w-1 -translate-x-full bg-yellow-400 transition-transform duration-300 group-hover:translate-x-0" />

      <div className="relative h-48 overflow-hidden bg-zinc-950">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-zinc-600">
            No Image
          </div>
        )}

        <span className={`absolute left-3 top-3 inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badgeClass}`}>
          {badgeText}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">

        <div className="flex items-start justify-between gap-3">
          <h2 className="text-base font-semibold text-zinc-100 transition-colors group-hover:text-yellow-400">
            {product.name}
          </h2>

          <span className="shrink-0 rounded-md border border-yellow-400/20 bg-yellow-400/10 px-2 py-0.5 text-sm font-semibold text-yellow-400">
            {priceText}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm text-zinc-400">
          {product.description ? product.description : 'No description provided.'}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-zinc-800 pt-4 mt-4">
          <span className="font-mono text-[11px] tracking-wider text-zinc-600">
            #{product.id}
          </span>
          <span className="text-xs text-zinc-600 transition-colors group-hover:text-yellow-400">
            In catalog
          </span>
        </div>

      </div>
    </article>
 </Link>
  );
}