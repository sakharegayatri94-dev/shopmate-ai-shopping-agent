import React from 'react';
import { Product, AdvancedFilterState } from '../types';
import { ProductCard } from './ProductCard';
import { LayoutGrid, List, Sparkles, Inbox } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  title?: string;
  subtitle?: string;
  layout?: 'grid' | 'list';
  onLayoutChange?: (layout: 'grid' | 'list') => void;
  showLayoutToggle?: boolean;
  emptyMessage?: string;
  badge?: string;
  contextFilter?: Partial<AdvancedFilterState>;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  title,
  subtitle,
  layout = 'grid',
  onLayoutChange,
  showLayoutToggle = false,
  emptyMessage = 'No products found matching your criteria.',
  badge,
  contextFilter,
}) => {
  if (products.length === 0) {
    return (
      <div className="py-16 text-center bg-white dark:bg-[#121217] border border-zinc-200/80 dark:border-white/5 rounded-3xl p-8 max-w-xl mx-auto shadow-xs">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
          <Inbox className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white">No products found</h3>
        <p className="text-sm text-zinc-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header if provided */}
      {(title || showLayoutToggle) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              {badge && (
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-500/10 border dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-400 text-xs font-bold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {badge}
                </span>
              )}
              {title && (
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {title}
                </h2>
              )}
            </div>
            {subtitle && <p className="text-xs sm:text-sm text-zinc-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
          </div>

          {showLayoutToggle && onLayoutChange && (
            <div className="flex items-center space-x-1 p-1 rounded-xl bg-zinc-100 dark:bg-[#1c1c24] border dark:border-white/5 self-start sm:self-auto">
              <button
                onClick={() => onLayoutChange('grid')}
                className={`p-1.5 rounded-lg text-xs font-medium transition-colors ${
                  layout === 'grid'
                    ? 'bg-white dark:bg-[#252530] text-zinc-900 dark:text-white shadow-xs'
                    : 'text-zinc-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
                title="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => onLayoutChange('list')}
                className={`p-1.5 rounded-lg text-xs font-medium transition-colors ${
                  layout === 'list'
                    ? 'bg-white dark:bg-[#252530] text-zinc-900 dark:text-white shadow-xs'
                    : 'text-zinc-500 dark:text-slate-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
                title="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Grid or List Content */}
      {layout === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              layout="grid"
              contextFilter={contextFilter}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col space-y-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              layout="list"
              contextFilter={contextFilter}
            />
          ))}
        </div>
      )}
    </div>
  );
};
