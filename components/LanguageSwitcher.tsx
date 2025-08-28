import React from 'react';
import { useTranslation } from '../contexts/LanguageContext';

const LanguageSwitcher: React.FC = () => {
  const { locale, setLocale, t } = useTranslation();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLocale(e.target.value);
  };

  return (
    <div className="relative">
      <select
        value={locale}
        onChange={handleLanguageChange}
        className="appearance-none bg-slate-100 text-slate-700 font-semibold ps-4 pe-8 py-2 rounded-lg hover:bg-slate-200 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
        aria-label={t('header.selectLanguage')}
      >
        <option value="en">English</option>
        <option value="ar">العربية</option>
      </select>
       <div className="pointer-events-none absolute inset-y-0 end-0 flex items-center px-2 text-slate-700">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
        </div>
    </div>
  );
};

export default LanguageSwitcher;