import React from 'react';
import type { Product } from '../types';
import { useTranslation } from '../contexts/LanguageContext';

// Simple inline SVG icons for the stat cards
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.965 5.965 0 0112 13a5.965 5.965 0 013 2.803M15 21a6 6 0 00-9-5.197" /></svg>;
const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;
const CursorClickIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672L13.684 16.6m0 0l-2.51-2.225.569-9.47 5.227 7.917-3.286 3.775zM13.684 16.6l4.267 3.067m-8.309-1.043A18.631 18.631 0 014.21 7.22l-1.152.062m3.072.262L3 7.493m8.285 16.64l-3.276-3.775L16.215 7.22l-1.152.062m3.072.262L13.115 4.992m2.162 2.162L13.115 4.992" /></svg>
const ShoppingCartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const DollarSignIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8v10m-3-4h6" /></svg>;
const PercentageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 19.5l-15-15" /><path strokeLinecap="round" strokeLinejoin="round" d="M6.5 10a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M17.5 14a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg>;


const StatCard: React.FC<{title: string; value: string; icon: React.ReactNode}> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex items-center space-x-4 rtl:space-x-reverse">
        <div className="bg-cyan-100 p-3 rounded-full">{icon}</div>
        <div>
            <p className="text-sm text-slate-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
    </div>
);

const BarChart: React.FC<{ title: string; data: { label: string; value: number | string; percentage: number }[]; noDataText: string }> = ({ title, data, noDataText }) => (
    <div className="bg-white p-6 rounded-xl shadow-md h-full">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">{title}</h3>
        <div className="space-y-4">
            {data.length > 0 ? data.map(item => (
                <div key={item.label} className="flex items-center text-sm">
                    <p className="w-1/3 text-slate-600 truncate" title={item.label}>{item.label}</p>
                    <div className="w-2/3 bg-slate-100 rounded-full h-6 flex items-center">
                        <div
                            className="bg-cyan-500 h-6 rounded-full flex items-center justify-end px-2 text-white font-medium"
                            style={{ width: `${item.percentage}%` }}
                        >
                           {item.value}
                        </div>
                    </div>
                </div>
            )) : <p className="text-slate-500">{noDataText}</p>}
        </div>
    </div>
);


interface AnalyticsPageProps {
  products: Product[];
  siteVisits: number;
}

const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ products, siteVisits }) => {
  const { t } = useTranslation();

  if (products.length === 0 && siteVisits === 0) {
    return (
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-6 text-center py-16 bg-white rounded-lg shadow-md">
            <h3 className="text-2xl font-semibold text-slate-700">{t('analytics.noDataTitle')}</h3>
            <p className="mt-2 text-slate-500">{t('analytics.noDataSubtitle')}</p>
        </div>
      </section>
    );
  }

  const totalViews = products.reduce((sum, p) => sum + p.views, 0);
  const totalClicks = products.reduce((sum, p) => sum + p.clicks, 0);
  const totalSales = products.reduce((sum, p) => sum + p.sales, 0);
  const totalRevenue = products.reduce((sum, p) => sum + (p.sales * p.price), 0);
  const averageCtr = totalViews > 0 ? (totalClicks / totalViews) * 100 : 0;
  
  const maxSales = Math.max(...products.map(p => p.sales), 0);
  const salesData = products.map(p => ({
    label: p.name,
    value: p.sales.toLocaleString(),
    percentage: maxSales > 0 ? (p.sales / maxSales) * 100 : 0,
  }));
  
  const maxViews = Math.max(...products.map(p => p.views), 0);
  // FIX: Completed the truncated file and added a default export.
  const viewsData = products.map(p => ({
      label: p.name,
      value: p.views.toLocaleString(),
      percentage: maxViews > 0 ? (p.views / maxViews) * 100 : 0
  }));

  return (
    <section className="py-16 sm:py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">{t('analytics.title')}</h2>
          <p className="mt-2 text-md text-slate-500">{t('analytics.subtitle')}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <StatCard title={t('analytics.siteVisits')} value={siteVisits.toLocaleString()} icon={<UsersIcon />} />
          <StatCard title={t('analytics.totalViews')} value={totalViews.toLocaleString()} icon={<EyeIcon />} />
          <StatCard title={t('analytics.totalClicks')} value={totalClicks.toLocaleString()} icon={<CursorClickIcon />} />
          <StatCard title={t('analytics.totalSales')} value={totalSales.toLocaleString()} icon={<ShoppingCartIcon />} />
          <StatCard title={t('analytics.totalRevenue')} value={`$${totalRevenue.toFixed(2)}`} icon={<DollarSignIcon />} />
          <StatCard title={t('analytics.averageCtr')} value={`${averageCtr.toFixed(2)}%`} icon={<PercentageIcon />} />
        </div>

        {/* Product Performance Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <BarChart title={t('analytics.salesByProduct')} data={salesData} noDataText={t('analytics.noSalesData')} />
          <BarChart title={t('analytics.viewsByProduct')} data={viewsData} noDataText={t('analytics.noViewsData')} />
        </div>
      </div>
    </section>
  );
};

export default AnalyticsPage;
