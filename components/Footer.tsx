import React from 'react';
import { LogoIcon } from './icons/LogoIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { useTranslation } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4 md:mb-0">
            <LogoIcon className="h-7 w-7 text-cyan-600" />
            <span className="text-lg font-bold text-slate-900">{t('app.brandName')}</span>
          </div>
          <p className="text-sm text-slate-500">
            {t('footer.copyright').replace('{year}', new Date().getFullYear().toString())}
          </p>
          <div className="flex space-x-6 rtl:space-x-reverse mt-4 md:mt-0">
            <a href="https://www.instagram.com/xx.yous_sef.xx/" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-600 transition-colors">
              <InstagramIcon className="h-6 w-6" />
              <span className="sr-only">Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;