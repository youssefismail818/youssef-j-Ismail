import React, { useState } from 'react';
import type { Product } from '../types';
import AddProductForm from './AddProductForm';
import ProductList from './ProductList';
import ConfirmationModal from './ConfirmationModal';
import { useTranslation } from '../contexts/LanguageContext';

interface ProductManagementProps {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const ProductManagement: React.FC<ProductManagementProps> = ({ products, setProducts }) => {
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const { t } = useTranslation();

  const handleOpenDeleteModal = (product: Product) => {
    setProductToDelete(product);
  };

  const handleCloseDeleteModal = () => {
    setProductToDelete(null);
  };

  const handleConfirmDelete = () => {
    if (productToDelete) {
      setProducts(prevProducts => prevProducts.filter(p => p.id !== productToDelete.id));
      handleCloseDeleteModal();
    }
  };

  return (
    <>
      <section id="products" className="py-16 sm:py-24 space-y-16">
          <AddProductForm setProducts={setProducts} />
          <ProductList products={products} onDeleteProduct={handleOpenDeleteModal} />
      </section>
      <ConfirmationModal
        isOpen={!!productToDelete}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        title={t('confirmationModal.title')}
        productName={productToDelete?.name || ''}
      />
    </>
  );
};

export default ProductManagement;