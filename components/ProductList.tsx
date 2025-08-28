import React, { useState, useMemo } from 'react';
import type { Product } from '../types';
import ProductCard from './ProductCard';
import { useTranslation } from '../contexts/LanguageContext';
import { SearchIcon } from './icons/SearchIcon';

interface ProductListProps {
  products: Product[];
  onDeleteProduct?: (product: Product) => void;
  onViewDetails?: (productId: number) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onDeleteProduct, onViewDetails }) => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, selectedCategory]);

  const groupedProducts = filteredProducts.reduce((acc, product) => {
    const { category } = product;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  const categoriesToDisplay = Object.keys(groupedProducts);
  const allCategories = ['all', ...Array.from(new Set(products.map(p => p.category)))];


  const renderContent = () => {
    if (products.length === 0) {
      return (
        <div className="text-center py-16 px-6 bg-white/70 backdrop-blur-sm rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-slate-700">{t('productList.emptyTitle')}</h3>
            <p className="mt-2 text-slate-500">{t('productList.emptySubtitle')}</p>
        </div>
      );
    }

    if (filteredProducts.length === 0) {
      return (
        <div className="text-center py-16 px-6 bg-white/70 backdrop-blur-sm rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-slate-700">{t('productList.noProductsFoundTitle')}</h3>
            <p className="mt-2 text-slate-500">{t('productList.noProductsFoundSubtitle')}</p>
        </div>
      )
    }

    return (
       <div className="space-y-16">
          {categoriesToDisplay.map((category) => (
            <div key={category}>
              <h3 className="text-2xl font-bold text-slate-800 mb-8 border-b-2 border-slate-200 pb-4">{t(`categories.${category}`)}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {groupedProducts[category].map((product) => (
                  <ProductCard key={product.id} product={product} onDelete={onDeleteProduct} onViewDetails={onViewDetails} />
                ))}
              </div>
            </div>
          ))}
        </div>
    );
  }

  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{t('productList.title')}</h2>
        <p className="mt-2 text-md text-slate-500">{t('productList.subtitle')}</p>
      </div>

      {/* Search and Filter */}
      <div className="mb-12 space-y-8 max-w-3xl mx-auto">
        {/* Search Bar */}
        <div className="relative flex items-center w-full bg-white rounded-full shadow-lg border border-slate-200 focus-within:ring-2 focus-within:ring-cyan-500 transition-all duration-300">
            <div className="ps-5 pe-2">
                <SearchIcon className="h-6 w-6 text-slate-400" />
            </div>
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t('productList.searchPlaceholder')}
                className="w-full h-full py-4 bg-transparent text-slate-900 focus:outline-none placeholder:text-slate-500"
            />
            <button className="bg-cyan-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-cyan-700 transition-colors m-1.5 flex-shrink-0">
                {t('productList.searchButton')}
            </button>
        </div>
        
        {/* Category Filters */}
        <div className="flex justify-center flex-wrap gap-4">
          {allCategories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 backdrop-blur-sm transform hover:-translate-y-0.5
                ${selectedCategory === category 
                  ? 'bg-white text-cyan-700 shadow-lg' 
                  : 'bg-white/30 text-slate-700 hover:bg-white/50 hover:shadow-md'
                }`
              }
            >
              {t(category === 'all' ? 'productList.filterAll' : `categories.${category}`)}
            </button>
          ))}
        </div>
      </div>
      
      {renderContent()}
    </div>
  );
};

export default ProductList;