import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Coins, 
  Home as HomeIcon, 
  FileText, 
  Utensils, 
  Info, 
  ArrowLeft, 
  Copy, 
  Sun, 
  Waves, 
  Coffee, 
  Mountain, 
  Store, 
  Ship, 
  TrainFront, 
  Bed, 
  Plane, 
  Car, 
  ShoppingBag, 
  CheckCircle2, 
  Lightbulb, 
  Calculator, 
  Search, 
  Star, 
  ShoppingCart, 
  Share2, 
  MapPin,
  Bus,
  Receipt
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DAYS_DATA } from './data';
import { DayData, ItineraryItem } from './types';

// --- Components ---

const BottomNav = ({ activeTab, setActiveTab, onHomeClick }: { activeTab: string, setActiveTab: (tab: string) => void, onHomeClick: () => void }) => {
  const tabs = [
    { id: 'home', label: '首頁', icon: HomeIcon },
    { id: 'itinerary', label: '行程', icon: FileText },
    { id: 'food', label: '美食', icon: Utensils },
    { id: 'info', label: '資訊', icon: Info },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-[#F1F3FB]/90 backdrop-blur-lg rounded-t-[2rem] shadow-[0_-4px_20px_rgba(0,94,163,0.05)]">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => {
            setActiveTab(tab.id);
            if (tab.id === 'home') onHomeClick();
          }}
          className={`flex flex-col items-center justify-center px-5 py-2 transition-all duration-150 active:scale-90 ${
            activeTab === tab.id 
              ? 'bg-[#F0E1C7] text-[#A13A0F] rounded-[1.25rem]' 
              : 'text-[#005EA3]/50 hover:text-[#005EA3]'
          }`}
        >
          <tab.icon size={24} fill={activeTab === tab.id ? "currentColor" : "none"} />
          <span className="font-body text-[12px] font-semibold mt-1">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = ({ title, showCurrency = true }: { title: string, showCurrency?: boolean }) => {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#F8F9FF]/80 backdrop-blur-md flex justify-between items-center px-6 h-16 shadow-none">
      <div className="flex items-center gap-3">
        <Calendar className="text-[#005EA3]" size={24} />
        <h1 className="text-xl font-bold tracking-tighter text-[#005EA3] font-headline">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        {showCurrency && (
          <div className="hidden md:flex items-center bg-secondary-container rounded-full px-4 py-1.5 gap-3">
            <Coins className="text-tertiary" size={16} />
            <span className="text-xs font-bold text-on-secondary-container">1,000 KRW ≈ 22 TWD</span>
          </div>
        )}
        <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#F0E1C7]/30 transition-colors text-[#005EA3]">
          <Coins size={24} />
        </button>
      </div>
    </header>
  );
};

const CurrencyConverter = () => {
  const [krw, setKrw] = useState(10000);
  const rate = 0.022;
  const twd = Math.round(krw * rate);

  return (
    <section className="bg-surface-container-low rounded-[2rem] p-8 space-y-6">
      <div className="flex items-center gap-3">
        <Calculator className="text-tertiary" size={24} />
        <h3 className="text-xl font-bold font-headline">匯率計算器</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="relative">
            <label className="block text-xs font-bold text-outline uppercase mb-2 ml-1">韓元 KRW</label>
            <input 
              className="w-full bg-surface-container-lowest border-none rounded-2xl py-4 px-6 text-2xl font-bold text-primary focus:ring-2 focus:ring-primary-fixed-dim transition-shadow outline-none" 
              type="number" 
              value={krw}
              onChange={(e) => setKrw(Number(e.target.value))}
            />
            <span className="absolute right-6 bottom-4 text-outline font-bold text-2xl">₩</span>
          </div>
          <div className="flex justify-center">
            <div className="text-primary-fixed-dim rotate-90 md:rotate-0">
              <ArrowLeft size={24} className="rotate-180" />
            </div>
          </div>
          <div className="relative">
            <label className="block text-xs font-bold text-outline uppercase mb-2 ml-1">台幣 TWD</label>
            <div className="w-full bg-primary-container text-on-primary rounded-2xl py-4 px-6 text-2xl font-bold flex justify-between items-center">
              <span>{twd}</span>
              <span className="text-sm font-medium">NT$</span>
            </div>
          </div>
        </div>
        <div className="bg-secondary-container rounded-2xl p-6 flex flex-col justify-center border border-outline-variant/10">
          <p className="text-on-secondary-container font-semibold text-sm mb-2 opacity-70">當前參考匯率</p>
          <p className="text-3xl font-bold text-on-secondary-container">1 KRW = 0.022 TWD</p>
          <p className="text-xs text-on-secondary-container mt-4 opacity-60">數據更新於 2024.05.20 12:00 PM</p>
          <hr className="my-4 border-on-secondary-container/10"/>
          <div className="flex items-center gap-2 text-tertiary">
            <Info size={16} />
            <span className="text-xs font-bold">釜山大部分換錢所位於南浦洞</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const HomePage = ({ onDayClick }: { onDayClick: (dayId: number) => void, key?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-20 pb-32 px-6 max-w-5xl mx-auto space-y-10"
    >
      <section className="relative group">
        <div className="asymmetric-clip overflow-hidden h-[450px] editorial-shadow">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDha8lzeH8OlwdKiw1FC5fS4-iqVTAi3YwNyun1r_AdY05eD8O2zpvw3JAzmmK2ifPyh1L2Xn__9G9ScFCC4TVwhMJ3jaIll4JJHiIXnjYEQM7JMEl_-fXfn_jVwrhXE0PST5h65-iNHn_VmGJCzEkmvS7Eq_vwTLzD9ozS95Bv9oa1FHGWMt6GJe0G9XvvW9_KfVgEumwn-s8jE_pyndpUZvvYQYtbUyFF3dfCX5YrKkFOo2oh3G-_WjXfc6xtyWb2u4ac2CbOFmOt"
            alt="Busan Coastline"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
          <div className="absolute bottom-10 left-10 text-on-primary">
            <p className="font-headline tracking-widest text-sm mb-2 opacity-90 uppercase">THE COASTAL ARCHIVIST</p>
            <h2 className="text-5xl font-extrabold font-headline leading-none">探索藍色<br/>釜山八日</h2>
          </div>
        </div>
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-tertiary-fixed rounded-full flex items-center justify-center p-4 text-center transform rotate-12 shadow-lg">
          <span className="text-on-tertiary-fixed font-bold leading-tight text-sm">最佳<br/>推薦</span>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h3 className="text-2xl font-bold font-headline text-primary">行程導覽</h3>
            <p className="text-outline text-sm">八天七夜，深度挖掘海洋城市之美</p>
          </div>
          <span className="text-tertiary font-bold font-headline text-lg">D1-D8</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {DAYS_DATA.map((day) => (
            <button 
              key={day.id}
              onClick={() => onDayClick(day.id)}
              className="aspect-square bg-surface-container-lowest p-6 rounded-xl flex flex-col justify-between items-start transition-all hover:bg-secondary-container hover:scale-95 duration-200 text-left"
            >
              <span className="text-3xl font-bold font-headline text-primary">D{day.id}</span>
              <span className="text-sm font-semibold text-outline">{day.highlights[0]}</span>
            </button>
          ))}
        </div>
      </section>

      <CurrencyConverter />

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
        <div className="relative h-64 rounded-3xl overflow-hidden group cursor-pointer">
          <img 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm0c8UTFYNRu-XV4bn1fWardI8fGnKejC5aFWOAflCAwp6iBMAVvWbe11JPNL-44UbPYqK2pc5vG28GugeKFYcUvR3-8fJVIpPFdSJwJ8bGALd5Qiv44--Y8vDiyONd3VPY0WzoiahfiQGFtc5u0iDKw5CC1RprGaQKi6pBbniy6zkV7JcdaM-f2Hage9dxIZO4KXVlIVsWAICtb9hvBtGPC6xky5h1RbFHjyJAylazAT0wZmvy94A3XZ-dvxaWVtJCpzu5lKEHzL4"
            alt="Food Guide"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <h4 className="text-white text-2xl font-bold font-headline">在地美食指南</h4>
            <p className="text-white/80 text-sm mt-2">嚴選影島、南浦洞必訪咖啡廳與海鮮</p>
          </div>
        </div>
        <div className="relative h-64 rounded-3xl overflow-hidden group cursor-pointer">
          <img 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMnHLdZKWVuGyE3fcZiXfaS6xXn6GwoEFxFc6SjO2pN1KbNmgS4w83hn1xZ8CPPgsWcvrFVeUsV_2fhDe7a_fH620jo3SahhsujTKhERya1_HN90IQjWK7gTIZEJYx7o3A6QkEQO7Rn3rXOTQnYBlDl7DX9DjYWaeyEmRT39T85LaDmwo1UWXf_Vp6fc5O6vKCp_JNKMVXAjbrNXFsDrSWYncyYIDpp5ezHaSPJhzlmawERDieCvoErsGN9ZTE8ZCqdD1ekGCg7KRJ"
            alt="Travel Info"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
            <h4 className="text-white text-2xl font-bold font-headline">實用旅遊資訊</h4>
            <p className="text-white/80 text-sm mt-2">地鐵、WOWPASS、寄行李等全攻略</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const DayDetailPage = ({ day, onBack }: { day: DayData, onBack: () => void, key?: string }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="pt-20 pb-32 px-6 max-w-3xl mx-auto"
    >
      <section className="mb-10 relative">
        <div className="flex flex-col gap-1 mb-6">
          <span className="text-tertiary font-bold tracking-[0.2em] text-sm uppercase">Day {day.id < 10 ? `0${day.id}` : day.id}</span>
          <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">{day.title}</h1>
          <p className="text-outline text-lg italic">{day.subtitle}</p>
        </div>
        <div className="relative h-[400px] w-full rounded-[2rem] overflow-hidden editorial-shadow group">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            src={day.heroImage}
            alt={day.heroAlt}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-8 left-8 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold tracking-widest uppercase">EPISODE {day.id < 10 ? `0${day.id}` : day.id}</span>
            </div>
            <p className="text-3xl font-bold font-headline">{day.title}</p>
          </div>
        </div>
      </section>

      {day.weather && (
        <section className="bg-secondary-container rounded-[2rem] p-8 mb-10 flex flex-col justify-center relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-tertiary font-bold text-lg">今日天氣</span>
            <div className="flex items-center gap-4 mt-4">
              <Sun className="text-primary" size={48} fill="currentColor" />
              <div>
                <div className="text-3xl font-bold text-on-secondary-container">{day.weather.temp}</div>
                <div className="text-sm opacity-70">{day.weather.condition}</div>
              </div>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-10">
            <Waves size={160} />
          </div>
        </section>
      )}

      <section className="bg-surface-container-low rounded-3xl p-6 mb-12">
        <h3 className="font-bold text-primary mb-3">行程重點</h3>
        <ul className="space-y-3">
          {day.highlights.map((h, i) => (
            <li key={i} className="flex items-center gap-3 text-sm">
              <span className="w-2 h-2 rounded-full bg-tertiary"></span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative">
        <div className="absolute left-[19px] top-4 bottom-4 w-px border-l-2 border-dashed border-primary-fixed-dim opacity-50"></div>
        <div className="space-y-16">
          {day.timeline.map((item, i) => (
            <div key={i} className="relative flex gap-8 md:gap-12">
              <div className="z-10 mt-2 flex-shrink-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg ${item.isHighlight ? 'bg-tertiary' : 'bg-primary'}`}>
                  {item.type === 'FLIGHT' && <Plane size={20} />}
                  {item.type === 'TRANSPORT' && <TrainFront size={20} />}
                  {item.type === 'SHUTTLE' && <Car size={20} />}
                  {item.type === 'LATE NIGHT SNACK' && <Utensils size={20} />}
                  {item.type === '景點' && <Mountain size={20} />}
                  {item.type === '住宿' && <Bed size={20} />}
                  {item.type === '美食' && <Utensils size={20} />}
                  {item.type === '美食與購物' && <ShoppingBag size={20} />}
                  {item.type === '聚會' && <Utensils size={20} />}
                  {!item.type && <MapPin size={20} />}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-4">
                  <span className="text-tertiary font-bold tracking-tighter text-xl">{item.time}</span>
                  <h4 className="text-2xl font-bold font-headline">{item.title}</h4>
                </div>
                <div className={`bg-surface-container-lowest rounded-[1.5rem] p-6 shadow-sm ${item.isHighlight ? 'border-l-4 border-tertiary' : ''}`}>
                  {item.image && (
                    <div className="aspect-video w-full rounded-2xl overflow-hidden mb-4">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  )}
                  <p className="text-outline leading-relaxed mb-4">{item.description}</p>
                  
                  {item.koreanName && (
                    <div className="flex items-center gap-2 mb-4">
                      <code className="bg-surface-container-low px-2 py-0.5 rounded text-sm font-medium">{item.koreanName}</code>
                      <button className="p-1 hover:bg-secondary-container rounded-md transition-colors">
                        <Copy size={16} className="text-tertiary" />
                      </button>
                    </div>
                  )}

                  {item.tags && (
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.tags.map((tag, ti) => (
                        <span key={ti} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-bold">{tag}</span>
                      ))}
                    </div>
                  )}

                  {item.options && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      {item.options.map((opt, oi) => (
                        <div key={oi} className="bg-surface-container-low p-4 rounded-xl">
                          <h5 className="font-bold text-primary mb-1">{opt.name}</h5>
                          <p className="text-xs text-outline mb-2">{opt.description}</p>
                          <button className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg text-[10px] font-bold w-full justify-center">
                            <span>{opt.koreanName}</span>
                            <Copy size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {day.reminders && (
        <section className="mt-16 bg-surface-container-low rounded-[2rem] p-8">
          <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Lightbulb className="text-primary" size={24} />
            最後提醒
          </h4>
          <ul className="space-y-4">
            {day.reminders.map((r, i) => (
              <li key={i} className="flex gap-4">
                <CheckCircle2 className="text-tertiary shrink-0" size={20} />
                <p className="text-sm text-outline leading-relaxed">{r}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-20 flex flex-col items-center">
        <button 
          onClick={onBack}
          className="group flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-bold shadow-xl shadow-primary/10 hover:scale-[1.02] active:scale-95 transition-all"
        >
          <ArrowLeft size={20} />
          <span>返回日期選擇</span>
        </button>
        <p className="mt-6 text-sm text-outline font-medium">Day {day.id < 10 ? `0${day.id}` : day.id}: {day.title} ・ 釜山，海岸記事</p>
      </section>
    </motion.div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedDayId, setSelectedDayId] = useState<number | null>(null);

  const selectedDay = selectedDayId ? DAYS_DATA.find(d => d.id === selectedDayId) : null;

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface antialiased">
      <Header title="釜山：海岸記事" />
      
      <main>
        <AnimatePresence mode="wait">
          {selectedDay ? (
            <DayDetailPage 
              key={`day-${selectedDay.id}`} 
              day={selectedDay} 
              onBack={() => setSelectedDayId(null)} 
            />
          ) : (
            <HomePage 
              key="home" 
              onDayClick={(id) => {
                setSelectedDayId(id);
                setActiveTab('itinerary');
              }} 
            />
          )}
        </AnimatePresence>
      </main>

      <BottomNav 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onHomeClick={() => setSelectedDayId(null)}
      />

      {/* Contextual FAB for adding location or sharing */}
      <button className="fixed right-6 bottom-28 w-14 h-14 bg-tertiary text-white rounded-full flex items-center justify-center editorial-shadow hover:scale-110 active:scale-95 transition-all z-40">
        <MapPin size={24} />
      </button>
    </div>
  );
}
