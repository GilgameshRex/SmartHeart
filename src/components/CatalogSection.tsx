import {
  ArrowRight,
  ExternalLink,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Volume2,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  CATALOG_PRODUCTS,
  CatalogCategoryId,
  CatalogProduct,
  getBrandPartners,
  getCatalogCategories,
  getPriceTiers,
  PriceTierId,
  SortMode,
} from '../data/catalogData';
import { PackageKey, PageId } from '../data/smartHeartData';
import { speakText } from '../utils/speech';

interface CatalogSectionProps {
  seniorMode: boolean;
  onSelectForPlanner: (recommendedPackage: PackageKey) => void;
  onNavigate: (page: PageId) => void;
}

export default function CatalogSection({
  seniorMode,
  onSelectForPlanner,
  onNavigate,
}: CatalogSectionProps) {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const brands = getBrandPartners(lang);
  const categories = getCatalogCategories(lang);
  const priceTiers = getPriceTiers(lang);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<CatalogCategoryId>('all');
  const [selectedPriceTier, setSelectedPriceTier] = useState<PriceTierId>('all');
  const [onlySubsidy, setOnlySubsidy] = useState(false);
  const [onlySenior, setOnlySenior] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [expandedProductId, setExpandedProductId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeBrandMeta = brands.find((b) => b.id === selectedBrand);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = CATALOG_PRODUCTS.filter((item) => {
      if (selectedBrand !== 'all' && item.brand !== selectedBrand) return false;
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;

      if (selectedPriceTier === 'under_15k' && item.referencePrice >= 15000) return false;
      if (
        selectedPriceTier === '15k_35k' &&
        (item.referencePrice < 15000 || item.referencePrice > 35000)
      ) {
        return false;
      }
      if (selectedPriceTier === 'over_35k' && item.referencePrice <= 35000) return false;

      if (onlySubsidy && !item.subsidyEligible) return false;
      if (onlySenior && !item.seniorFriendly) return false;

      if (!query) return true;

      const haystack = [
        item.brand,
        item.nameZh,
        item.nameEn,
        item.modelCode,
        item.highlightsZh,
        item.highlightsEn,
        item.advisorTipZh,
        item.advisorTipEn,
        item.smartProtocol,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    if (sortMode === 'price_asc') {
      return [...list].sort((a, b) => a.referencePrice - b.referencePrice);
    }
    if (sortMode === 'price_desc') {
      return [...list].sort((a, b) => b.referencePrice - a.referencePrice);
    }
    return list;
  }, [
    onlySenior,
    onlySubsidy,
    searchQuery,
    selectedBrand,
    selectedCategory,
    selectedPriceTier,
    sortMode,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedBrand !== 'all' ||
    selectedCategory !== 'all' ||
    selectedPriceTier !== 'all' ||
    onlySubsidy ||
    onlySenior ||
    sortMode !== 'featured';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('all');
    setSelectedCategory('all');
    setSelectedPriceTier('all');
    setOnlySubsidy(false);
    setOnlySenior(false);
    setSortMode('featured');
  };

  const getCategoryLabel = (catId: CatalogProduct['category']) =>
    categories.find((c) => c.id === catId)?.label ?? catId;

  const handleReadProduct = (item: CatalogProduct) => {
    const name = isEn ? item.nameEn : item.nameZh;
    const tip = isEn ? item.advisorTipEn : item.advisorTipZh;
    const priceText = isEn
      ? `Reference price NT$ ${item.referencePrice.toLocaleString()}.`
      : `參考售價新台幣 ${item.referencePrice.toLocaleString()} 元。`;
    const msg = `${item.brand} ${name}. ${priceText} ${tip}`;
    speakText(msg, lang);
  };

  const bodySize = seniorMode ? 'text-base' : 'text-sm';

  return (
    <section
      id="catalog"
      className="py-16 lg:py-20 bg-[#161829] text-slate-100 border-b border-indigo-900/50"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-indigo-300 mb-2">
              {isEn
                ? 'ELife Storefront Directory · Brands & Smart Appliances'
                : '全國電子精選通路型錄 · 品牌與智慧家電導覽'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {isEn
                ? 'Search & Filter Representative Brands, Categories, and Price Tiers'
                : '依品牌、產品類型與預算區間，快速探索適合居家的智慧家電'}
            </h2>
          </div>

          <a
            href="https://www.elifemall.com.tw"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-float inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1F2440] border border-indigo-400/40 hover:border-[#5EEAD4] text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            {isEn ? 'Visit ELife Official Store' : '前往全國電子線上購物官網'}
            <ExternalLink className="w-4 h-4 text-[#5EEAD4]" />
          </a>
        </div>

        {/* Prototype Data Transparency Note */}
        <div className="mb-8 rounded-xl border border-indigo-800/60 bg-[#1D2138] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isEn
              ? 'Advisory Showcase Catalog: Displays representative brands, smart appliance categories, and NT$ reference price tiers structured inside SmartPlanner for fast consultation. Live store inventory, exact SKUs, and seasonal discounts follow the official ELife website.'
              : '展示型錄說明：本頁內建全國電子常見主力品牌、商品分類與參考價格區間，協助顧問與顧客快速篩選比較；實際即時庫存、促銷檔期與完整商品規格請以全國電子官方購物網站為準。'}
          </p>
          <span className="text-xs font-mono-num text-[#5EEAD4] whitespace-nowrap shrink-0">
            {isEn
              ? `${filteredProducts.length} / ${CATALOG_PRODUCTS.length} items`
              : `顯示 ${filteredProducts.length} / ${CATALOG_PRODUCTS.length} 項`}
          </span>
        </div>

        {/* Search & Filter Control Panel */}
        <div className="rounded-xl border border-slate-700/80 bg-[#1C2035] p-5 sm:p-6 mb-8 space-y-6">
          {/* Row 1: Search Input + Sort + Reset */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
            <div className="lg:col-span-7 relative">
              <label htmlFor="catalog-search" className="sr-only">
                {isEn ? 'Search brands, appliances, or features' : '搜尋品牌、產品名稱或功能關鍵字'}
              </label>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="catalog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isEn
                    ? 'Search brand, appliance, Matter, Wi-Fi, dehumidifier...'
                    : '搜尋品牌、商品關鍵字（例：Panasonic、除濕機、Matter、語音電視）...'
                }
                className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-[#121526] border border-slate-700 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#5EEAD4]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isEn ? 'Clear search' : '清除搜尋字詞'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="lg:col-span-3 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-indigo-300 shrink-0" />
              <label htmlFor="catalog-sort" className="sr-only">
                {isEn ? 'Sort products' : '排序方式'}
              </label>
              <select
                id="catalog-sort"
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                className="w-full px-3 py-2.5 rounded-lg bg-[#121526] border border-slate-700 text-sm text-white focus:outline-none focus:border-[#5EEAD4]"
              >
                <option value="featured">{isEn ? 'Recommended Order' : '顧問推薦排序'}</option>
                <option value="price_asc">{isEn ? 'Price: Low to High' : '價格：由低到高'}</option>
                <option value="price_desc">{isEn ? 'Price: High to Low' : '價格：由高到低'}</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                className="btn-float w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-slate-700 bg-[#121526] text-xs sm:text-sm font-medium text-slate-200 hover:border-indigo-400 disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isEn ? 'Reset' : '重設條件'}
              </button>
            </div>
          </div>

          {/* Row 2: Brand Filter Buttons */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
              <span className="text-xs font-semibold text-slate-300">
                {isEn ? 'Filter by Partner Brand' : '依合作品牌篩選'}
              </span>
              {activeBrandMeta && (
                <span className="text-xs text-[#5EEAD4]">{activeBrandMeta.tagline}</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedBrand('all')}
                className={`btn-float px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedBrand === 'all'
                    ? 'bg-[#0F766E] border-[#2DD4BF]/60 text-white'
                    : 'bg-[#121526] border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                {isEn ? 'All Brands' : '全部品牌'}
              </button>
              {brands.map((brand) => {
                const active = selectedBrand === brand.id;
                return (
                  <button
                    key={brand.id}
                    type="button"
                    onClick={() => setSelectedBrand(active ? 'all' : brand.id)}
                    className={`btn-float px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0F766E] border-[#2DD4BF]/60 text-white'
                        : 'bg-[#121526] border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
                    }`}
                  >
                    {brand.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 3: Product Type & Price Tier Filters */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 border-t border-slate-700/80">
            <div className="lg:col-span-7">
              <span className="block text-xs font-semibold text-slate-300 mb-2">
                {isEn ? 'Product Type' : '產品類型'}
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`btn-float px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-indigo-600/80 border-indigo-400 text-white'
                          : 'bg-[#121526] border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="block text-xs font-semibold text-slate-300 mb-2">
                {isEn ? 'Price Range (NT$)' : '價格區間（新台幣）'}
              </span>
              <div className="flex flex-wrap gap-2">
                {priceTiers.map((tier) => {
                  const active = selectedPriceTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedPriceTier(tier.id)}
                      className={`btn-float px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                        active
                          ? 'bg-indigo-600/80 border-indigo-400 text-white'
                          : 'bg-[#121526] border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Row 4: Quick Advisory Attribute Filters */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-700/80">
            <span className="text-xs font-semibold text-slate-400">
              {isEn ? 'Advisory Highlights:' : '智慧顧問快速篩選：'}
            </span>
            <button
              type="button"
              onClick={() => setOnlySenior((prev) => !prev)}
              aria-pressed={onlySenior}
              className={`btn-float px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer ${
                onlySenior
                  ? 'bg-[#0F766E] border-[#2DD4BF]/60 text-white'
                  : 'bg-[#121526] border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              {isEn ? 'Senior-Friendly Pick' : '銀髮友善操作優先'}
            </button>
            <button
              type="button"
              onClick={() => setOnlySubsidy((prev) => !prev)}
              aria-pressed={onlySubsidy}
              className={`btn-float px-3 py-1.5 rounded-lg text-xs font-semibold border whitespace-nowrap shrink-0 cursor-pointer ${
                onlySubsidy
                  ? 'bg-[#0F766E] border-[#2DD4BF]/60 text-white'
                  : 'bg-[#121526] border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              {isEn ? 'Eco Subsidy / Tax Refund Eligible' : '節能補助／退稅適用指引'}
            </button>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-slate-700/80 bg-[#1C2035] p-10 text-center space-y-4">
            <p className="text-lg font-bold text-white">
              {isEn ? 'No appliances match your current filters' : '找不到符合目前篩選條件的商品'}
            </p>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              {isEn
                ? 'Try clearing a brand, adjusting the price range, or resetting all filters to view the full catalog.'
                : '建議放寬價格區間、取消部分篩選條件，或重設條件瀏覽全國電子精選商品。'}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-float inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {isEn ? 'Reset All Filters' : '重設全部篩選條件'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((item) => {
              const title = isEn ? item.nameEn : item.nameZh;
              const highlights = isEn ? item.highlightsEn : item.highlightsZh;
              const tip = isEn ? item.advisorTipEn : item.advisorTipZh;
              const priceNote = isEn ? item.priceNoteEn : item.priceNoteZh;
              const isExpanded = expandedProductId === item.id;
              const imgFailed = failedImages[item.id];

              return (
                <article
                  key={item.id}
                  className="btn-float rounded-xl border border-slate-700/80 bg-[#1E2235] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* 4:3 Studio Visual with Fallback Container */}
                    <div className="aspect-[4/3] w-full bg-[#121526] border-b border-slate-700/70 overflow-hidden">
                      {imgFailed ? (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#15182B]">
                          <p className="text-xs font-semibold text-indigo-300">{item.brand}</p>
                          <p className="mt-1 text-sm font-bold text-white">{title}</p>
                        </div>
                      ) : (
                        <img
                          src={item.imageUrl}
                          alt={`${item.brand} ${title}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>

                    {/* Clean Unboxed Metadata + Card Header */}
                    <div className="p-5">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400 mb-1.5">
                        <span className="font-semibold text-[#5EEAD4]">{item.brand}</span>
                        <span aria-hidden="true">·</span>
                        <span>{getCategoryLabel(item.category)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.smartProtocol}</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {title}
                      </h3>

                      <p className={`mt-2 text-slate-300 leading-relaxed ${bodySize}`}>
                        {highlights}
                      </p>

                      {isExpanded && (
                        <div className="mt-4 pt-3 border-t border-slate-700/80 space-y-2 text-xs sm:text-sm text-slate-300">
                          <p>
                            <span className="font-semibold text-indigo-300">
                              {isEn ? 'Series / Ref: ' : '系列參考：'}
                            </span>
                            {item.modelCode}
                          </p>
                          <p className="leading-relaxed">
                            <span className="font-semibold text-[#5EEAD4]">
                              {isEn ? 'Advisor Tip: ' : '顧問建議：'}
                            </span>
                            {tip}
                          </p>
                          {item.subsidyEligible && (
                            <p className="text-emerald-300 text-xs">
                              {isEn
                                ? 'Eligible for energy-efficiency subsidy / tax refund guidance (subject to authority rules).'
                                : '提供節能家電補助或貨物稅退稅引導說明（實際資格依主管機關規定辦理）。'}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price Baseline + Actions */}
                  <div className="px-5 pb-5 pt-3 border-t border-slate-700/70 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <p className="text-xl font-bold text-white tabular-nums">
                          NT$ {item.referencePrice.toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5">{priceNote}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleReadProduct(item)}
                        aria-label={isEn ? `Read ${title} aloud` : `語音朗讀 ${title}`}
                        className="btn-float inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-700 bg-[#121526] text-xs font-medium text-[#5EEAD4] hover:border-[#2DD4BF] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        {isEn ? 'Listen' : '語音說明'}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedProductId(isExpanded ? null : item.id)
                        }
                        className="btn-float px-3 py-2 rounded-lg border border-slate-700 bg-[#121526] text-xs font-semibold text-slate-200 hover:border-indigo-400 whitespace-nowrap cursor-pointer"
                      >
                        {isExpanded
                          ? isEn
                            ? 'Hide Details'
                            : '收合建議'
                          : isEn
                          ? 'Advisor Notes'
                          : '查看顧問建議'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectForPlanner(item.recommendedPackage)}
                        className="btn-float inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                      >
                        {isEn ? 'Plan Setup' : '帶入規劃'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Store Booking Callout */}
        <div className="mt-10 rounded-xl border border-indigo-800/60 bg-[#1C2035] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white">
              {isEn
                ? 'Want to Compare Real Appliances With a Store Advisor?'
                : '想現場看實機或確認家裡空間、管線適不適合安裝？'}
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              {isEn
                ? 'Complete the 3-minute quiz to book a Digital City store advisor or schedule an on-site survey (NT$ 800 waived on orders ≥ NT$ 2,500).'
                : '完成 3 分鐘生活測驗即可直接預約 Digital City 門市顧問，或申請到府量測評估（$800 場勘費滿 $2,500 可全額折抵）。'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="btn-float inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F766E] hover:bg-[#115E59] text-sm font-semibold text-white whitespace-nowrap cursor-pointer"
            >
              {isEn ? 'Book Store Advisor' : '預約門市看機與諮詢'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
