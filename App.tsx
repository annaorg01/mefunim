
import React, { useState, useMemo } from 'react';
import { EVACUEE_DATA, HOTEL_LOCATIONS } from './constants';
import { Evacuee, EvacuationStatus, BuildingStatus } from './types';
import { MapView } from './components/MapView';
import { EvacueeCard } from './components/EvacueeCard';
import { EvacueeDetail } from './components/EvacueeDetail';
import { ExternalSystems } from './components/ExternalSystems';
import { Search, Filter, LayoutGrid, Map as MapIcon, BarChart3, Users, AlertCircle, ShieldCheck as ShieldIcon, Home as HotelIcon, ChevronDown, Activity } from 'lucide-react';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvacuee, setSelectedEvacuee] = useState<Evacuee | null>(null);
  const [statusFilter, setStatusFilter] = useState<BuildingStatus | 'ALL'>('ALL');
  const [evacuationFilter, setEvacuationFilter] = useState<EvacuationStatus | 'ALL'>('ALL');
  const [hotelFilter, setHotelFilter] = useState<string | 'ALL'>('ALL');
  const [showHotelsOnMap, setShowHotelsOnMap] = useState(false);
  const [showDashboard, setShowDashboard] = useState(true);

  const filteredEvacuees = useMemo(() => {
    return EVACUEE_DATA.filter(ev => {
      const fullName = `${ev.firstName} ${ev.lastName}`;
      const matchesSearch = fullName.includes(searchQuery) || ev.street.includes(searchQuery) || ev.phone.includes(searchQuery);
      const matchesStatus = statusFilter === 'ALL' || ev.buildingStatus === statusFilter;
      const matchesEvacuation = evacuationFilter === 'ALL' || ev.status === evacuationFilter;
      const matchesHotel = hotelFilter === 'ALL' || ev.stayPlace === hotelFilter;
      return matchesSearch && matchesStatus && matchesEvacuation && matchesHotel;
    });
  }, [searchQuery, statusFilter, evacuationFilter, hotelFilter]);

  const hotelStats = useMemo(() => {
    const stats: Record<string, { people: number, units: number }> = {};
    EVACUEE_DATA.forEach(e => {
      const place = e.stayPlace || 'לא ידוע';
      if (!stats[place]) stats[place] = { people: 0, units: 0 };
      stats[place].people += e.familySize;
      stats[place].units += 1;
    });
    return Object.entries(stats).sort((a, b) => b[1].people - a[1].people);
  }, []);

  const stats = useMemo(() => {
    return {
      total: EVACUEE_DATA.length,
      totalSouls: EVACUEE_DATA.reduce((acc, curr) => acc + curr.familySize, 0),
      missing: EVACUEE_DATA.filter(e => e.status === EvacuationStatus.MISSING).length,
      damaged: EVACUEE_DATA.filter(e => e.buildingStatus !== BuildingStatus.INTACT).length,
    };
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden text-right bg-white font-sans" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b px-8 py-4 flex items-center justify-between z-30 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="relative group cursor-pointer">
            <div className="w-14 h-14 bg-gradient-to-tr from-blue-700 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-2xl rotate-2 group-hover:rotate-0 transition-transform duration-300">
               <span className="text-xl font-black tracking-tighter">LINA</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-rose-500 border-4 border-white rounded-full"></div>
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight leading-none">ניהול מפונים איגוד המנמרים</h1>
            <p className="text-[11px] text-indigo-500 font-black uppercase tracking-widest mt-1">מערכת שליטה ובקרה • דוח 12-18 ביולי</p>
          </div>
        </div>

        <div className="flex-1 max-w-2xl mx-16 relative">
          <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="חפש לפי שם, רחוב, או טלפון..."
            className="w-full bg-gray-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl py-3 pr-14 pl-6 transition-all text-sm outline-none font-bold placeholder:text-gray-300 shadow-inner"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-8">
          <div className="hidden lg:flex gap-10">
             <div className="text-right">
                <div className="text-2xl font-black text-gray-900 leading-none">{stats.totalSouls}</div>
                <div className="text-[11px] text-gray-400 font-black flex items-center gap-1 mt-1">
                   <Users size={12}/> נפשות רשומות
                </div>
             </div>
             <div className="text-right">
                <div className="text-2xl font-black text-rose-600 leading-none">{stats.missing}</div>
                <div className="text-[11px] text-gray-400 font-black flex items-center gap-1 mt-1">
                   <AlertCircle size={12}/> נעדרים/מנותקי קשר
                </div>
             </div>
          </div>
          <button className="bg-indigo-600 text-white px-7 py-3.5 rounded-2xl font-black text-sm hover:bg-indigo-700 transition-all shadow-lg active:scale-95 flex items-center gap-2">
            <LayoutGrid size={18} />
            הפק דוח מצב
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar Results */}
        <div className="w-full md:w-[450px] flex flex-col border-l border-gray-100 bg-white z-20 shadow-2xl overflow-hidden">
          <ExternalSystems />
          
          <div className="p-5 border-b flex flex-col gap-3 bg-gray-50/50">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-gray-400 uppercase tracking-widest">
                רשימת מפונים ({filteredEvacuees.length})
              </span>
              <div className="text-[10px] text-indigo-600 font-black bg-indigo-50 px-2 py-0.5 rounded uppercase">מעודכן ל-18 ביולי</div>
            </div>
            
            <div className="grid grid-cols-1 gap-2">
              {/* Hotel Filter */}
              <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-gray-100 shadow-sm relative">
                <HotelIcon size={14} className="text-gray-400" />
                <select 
                  className="text-xs bg-transparent font-black text-gray-700 outline-none w-full appearance-none cursor-pointer z-10"
                  value={hotelFilter}
                  onChange={(e) => setHotelFilter(e.target.value)}
                >
                  <option value="ALL">כל בתי המלון / מרכזי שהייה</option>
                  {HOTEL_LOCATIONS.map(h => (
                    <option key={h.id} value={h.name}>{h.name}</option>
                  ))}
                  <option value="לא ידוע">לא ידוע</option>
                </select>
                <ChevronDown size={14} className="text-gray-400 absolute left-3 pointer-events-none" />
              </div>

              <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-gray-100 shadow-sm relative">
                  <Filter size={14} className="text-gray-400" />
                  <select 
                    className="text-xs bg-transparent font-black text-gray-700 outline-none w-full appearance-none cursor-pointer z-10"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as any)}
                  >
                    <option value="ALL">כל המבנים</option>
                    {Object.values(BuildingStatus).map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="text-gray-400 absolute left-3 pointer-events-none" />
                </div>
                <div className="flex-1 flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-gray-100 shadow-sm relative">
                  <ShieldIcon size={14} className="text-gray-400" />
                  <select 
                    className="text-xs bg-transparent font-black text-gray-700 outline-none w-full appearance-none cursor-pointer z-10"
                    value={evacuationFilter}
                    onChange={(e) => setEvacuationFilter(e.target.value as any)}
                  >
                    <option value="ALL">כל הסטטוסים</option>
                    <option value={EvacuationStatus.SAFE}>בטוחים</option>
                    <option value={EvacuationStatus.MISSING}>נעדרים</option>
                  </select>
                  <ChevronDown size={14} className="text-gray-400 absolute left-3 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-gray-50/20">
            {filteredEvacuees.length > 0 ? (
              filteredEvacuees.map(ev => (
                <EvacueeCard 
                  key={ev.id} 
                  evacuee={ev} 
                  isSelected={selectedEvacuee?.id === ev.id}
                  onClick={() => setSelectedEvacuee(ev)}
                />
              ))
            ) : (
              <div className="p-16 text-center text-gray-400 flex flex-col items-center gap-6">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center border-2 border-dashed border-gray-200">
                  <Search size={40} className="opacity-10" />
                </div>
                <div>
                  <p className="font-black text-gray-900 text-lg">אין תוצאות התואמות לחיפוש</p>
                  <p className="text-sm font-medium">נסה לשנות את מסנני המלון, המבנה או מצב הפינוי</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Map Container */}
        <div className="flex-1 relative bg-gray-100">
          <MapView 
            evacuees={filteredEvacuees} 
            selectedEvacuee={selectedEvacuee}
            onEvacueeSelect={setSelectedEvacuee}
            hotels={HOTEL_LOCATIONS}
            showHotels={showHotelsOnMap}
          />
          
          {/* Floating Map Controls */}
          <div className="absolute top-6 left-6 z-10 flex flex-col gap-3">
            <button 
              onClick={() => setShowHotelsOnMap(!showHotelsOnMap)}
              className={`w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 border border-gray-100 ${showHotelsOnMap ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800'}`}
              title="הצג בתי מלון על המפה"
            >
              <HotelIcon size={24} />
            </button>
            <button 
              onClick={() => setShowDashboard(!showDashboard)}
              className={`w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 border border-gray-100 ${showDashboard ? 'bg-indigo-600 text-white' : 'bg-white text-gray-800'}`}
              title="תצוגת דשבורד מלונות"
            >
              <Activity size={24} />
            </button>
          </div>

          {/* Hotel Dashboard Panel */}
          {showDashboard && (
            <div className="absolute bottom-10 left-10 z-10 w-80 bg-white/95 backdrop-blur rounded-3xl shadow-2xl border border-gray-100 overflow-hidden p-6 animate-in fade-in slide-in-from-bottom-5 duration-500">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-black text-gray-900">דשבורד תפוסה במלונות</h3>
                <BarChart3 size={16} className="text-indigo-600" />
              </div>
              <div className="space-y-4 max-h-60 overflow-y-auto pr-1">
                {hotelStats.map(([name, stat]) => (
                  <div key={name} className="group cursor-pointer" onClick={() => setHotelFilter(name)}>
                    <div className="flex justify-between text-xs font-bold mb-1.5">
                      <span className="text-gray-700">{name}</span>
                      <span className="text-indigo-600">{stat.people} נפשות ({stat.units} יחידות)</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-indigo-600 h-full rounded-full transition-all duration-1000 group-hover:bg-indigo-400" 
                        style={{ width: `${Math.min(100, (stat.people / stats.totalSouls) * 300)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Detail Panel Overlay */}
      {selectedEvacuee && (
        <EvacueeDetail 
          evacuee={selectedEvacuee} 
          onClose={() => setSelectedEvacuee(null)} 
        />
      )}
    </div>
  );
};

export default App;
