import React, { useState } from 'react';
import type { Product } from '../types';
import { PhotoIcon } from './icons/PhotoIcon';
import { useTranslation } from '../contexts/LanguageContext';

interface AddProductFormProps {
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

const AddProductForm: React.FC<AddProductFormProps> = ({ setProducts }) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [category, setCategory] = useState('stories_novels');
  const [gumroadLink, setGumroadLink] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !price || !category || !gumroadLink) {
      alert(t('addProductForm.alertAllFields'));
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name,
      description,
      price: parseFloat(price),
      imageUrl: imagePreview || undefined,
      category,
      gumroadLink,
      views: 0,
      clicks: 0,
      sales: 0,
      comments: [],
    };

    setProducts(prevProducts => [...prevProducts, newProduct]);
    
    // Show success message
    setSuccessMessage(t('addProductForm.successMessage'));
    setTimeout(() => {
      setSuccessMessage('');
    }, 4000);

    // Reset form
    setName('');
    setDescription('');
    setPrice('');
    setImagePreview(null);
    setCategory('stories_novels');
    setGumroadLink('');
  };

  return (
    <div id="add-product" className="container mx-auto px-6">
      <div className="bg-gradient-to-br from-cyan-50 to-sky-50 p-8 rounded-2xl shadow-lg max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-cyan-800 mb-6 text-center">{t('addProductForm.title')}</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {successMessage && (
            <div className="bg-green-100 border-l-4 rtl:border-l-0 rtl:border-r-4 border-green-500 text-green-800 p-4 rounded-lg" role="alert">
              <p className="font-semibold">{successMessage}</p>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-semibold text-slate-700">{t('addProductForm.productName')}</label>
              <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition bg-white/60 backdrop-blur-sm" placeholder={t('addProductForm.productNamePlaceholder')} />
            </div>
             <div className="space-y-2">
              <label htmlFor="price" className="text-sm font-semibold text-slate-700">{t('addProductForm.price')}</label>
              <input type="number" id="price" value={price} onChange={e => setPrice(e.target.value)} min="0" step="0.01" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition bg-white/60 backdrop-blur-sm" placeholder={t('addProductForm.pricePlaceholder')} />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="description" className="text-sm font-semibold text-slate-700">{t('addProductForm.description')}</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition bg-white/60 backdrop-blur-sm" placeholder={t('addProductForm.descriptionPlaceholder')}></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">{t('addProductForm.productImage')}</label>
                <div className="mt-1">
                    {imagePreview ? (
                      <div className="relative">
                        <img src={imagePreview} alt={t('addProductForm.imagePreviewAlt')} className="w-full h-40 object-cover rounded-lg" />
                        <button
                          type="button"
                          onClick={() => setImagePreview(null)}
                          className="absolute top-2 end-2 bg-white/70 backdrop-blur-sm text-slate-700 rounded-full p-1.5 hover:bg-white"
                          aria-label={t('addProductForm.removeImage')}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                      </div>
                    ) : (
                      <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-lg">
                        <div className="space-y-1 text-center">
                          <PhotoIcon className="mx-auto h-12 w-12 text-slate-400" />
                          <div className="flex text-sm text-slate-600 justify-center">
                            <label htmlFor="file-upload" className="relative cursor-pointer bg-transparent rounded-md font-medium text-cyan-600 hover:text-cyan-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-cyan-500">
                              <span>{t('addProductForm.uploadClick')}</span>
                              <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*" />
                            </label>
                             <p className="ps-1">{t('addProductForm.uploadDragDrop')}</p>
                          </div>
                          <p className="text-xs text-slate-500">{t('addProductForm.uploadFormats')}</p>
                        </div>
                      </div>
                    )}
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="category" className="text-sm font-semibold text-slate-700">{t('addProductForm.category')}</label>
                  <select id="category" value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition bg-white/60 backdrop-blur-sm">
                    <option value="stories_novels">{t('categories.stories_novels')}</option>
                    <option value="kids_coloring">{t('categories.kids_coloring')}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label htmlFor="gumroadLink" className="text-sm font-semibold text-slate-700">{t('addProductForm.gumroadLink')}</label>
                  <input type="url" id="gumroadLink" value={gumroadLink} onChange={e => setGumroadLink(e.target.value)} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition bg-white/60 backdrop-blur-sm" placeholder={t('addProductForm.gumroadLinkPlaceholder')} />
                </div>
              </div>
          </div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="bg-cyan-600 text-white font-bold px-8 py-3 rounded-lg hover:bg-cyan-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              {t('addProductForm.addButton')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// FIX: Added default export to fix the import error in ProductManagement.tsx
export default AddProductForm;