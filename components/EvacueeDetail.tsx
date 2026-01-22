
import React from 'react';
import { Evacuee, BuildingStatus, EvacuationStatus } from '../types';
import { 
  X, Phone, Home, Info, AlertTriangle, Utensils, 
  Accessibility, Dog, Car, FileCheck, ShieldCheck, HeartPulse, UserCircle 
} from 'lucide-react';

interface Props {
  evacuee: Evacuee;
  onClose: () => void;
}

export const EvacueeDetail: React.FC<Props> = ({ evacuee, onClose }) => {
  return (
    <div className="fixed inset-y-0 left-0 w-full md:w-[500px] bg-white shadow-2xl z-50 transform transition-transform animate-in slide-in-from-left duration-300 overflow-y-auto border-r border-gray-200">
      <div className="sticky top-0 bg-white z-10 p-5 border-b flex justify-between items-center shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-gray-900">{evacuee.firstName} {evacuee.lastName}</h2>
          <div className={`mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
            evacuee.status === EvacuationStatus.SAFE ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
          }`}>
            {evacuee.status === EvacuationStatus.SAFE ? <ShieldCheck size={14}/> : <AlertTriangle size={14}/>}
            {evacuee.status === EvacuationStatus.SAFE ? 'סטטוס: בטוח' : 'סטטוס: נעדר'}
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <X size={24} className="text-gray-500" />
        </button>
      </div>

      <div className="p-6 space-y-8 pb-24">
        {/* Basic Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-center">
            <div className="text-blue-600 text-[10px] font-bold uppercase mb-1 flex items-center justify-center gap-1">
               גיל
            </div>
            <div className="text-lg font-black text-blue-900">{evacuee.age || 'N/A'}</div>
          </div>
          <div className="bg-purple-50 p-3 rounded-xl border border-purple-100 text-center">
            <div className="text-purple-600 text-[10px] font-bold uppercase mb-1 flex items-center justify-center gap-1">
               נפשות
            </div>
            <div className="text-lg font-black text-purple-900">{evacuee.familySize}</div>
          </div>
          <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 text-center">
            <div className="text-emerald-600 text-[10px] font-bold uppercase mb-1 flex items-center justify-center gap-1">
               קבוצה
            </div>
            <div className="text-lg font-black text-emerald-900">{evacuee.gender || 'N/A'}</div>
          </div>
        </div>

        {/* Contact & Location Section */}
        <section>
          <h4 className="font-black text-gray-400 text-[11px] uppercase tracking-widest mb-4 flex items-center gap-2 border-b pb-2">
            <Info size={14} /> פרטי התקשרות ומיקום שהייה
          </h4>
          <div className="space-y-4">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                <Phone size={22} />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900 leading-tight">{evacuee.phone}</div>
                <div className="text-xs text-gray-400 font-medium">טלפון נייד ליצירת קשר</div>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                <Home size={22} />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900 leading-tight">{evacuee.street} {evacuee.houseNumber}</div>
                <div className="text-xs text-gray-400 font-medium">כתובת מגורים מקורית</div>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                <UserCircle size={22} />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900 leading-tight">{evacuee.stayPlace || 'לא צויין'}</div>
                <div className="text-xs text-gray-400 font-medium">מיקום שהייה נוכחי (Stay Place)</div>
              </div>
            </div>
          </div>
        </section>

        {/* Property & Claims Section */}
        <section>
          <h4 className="font-black text-gray-400 text-[11px] uppercase tracking-widest mb-4 flex items-center gap-2 border-b pb-2">
            <AlertTriangle size={14} /> סטטוס נכס ותביעות רכוש
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="text-xs text-gray-500 mb-1 font-bold">מצב המבנה</div>
              <div className={`text-sm font-black ${
                evacuee.buildingStatus === BuildingStatus.INTACT ? 'text-emerald-600' : 'text-rose-600'
              }`}>{evacuee.buildingStatus}</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="text-xs text-gray-500 mb-1 font-bold">תביעת מס רכוש</div>
              <div className="text-sm font-black text-gray-900">{evacuee.propertyTaxClaimStatus}</div>
            </div>
          </div>
        </section>

        {/* Logistics & Inventory */}
        <section>
          <h4 className="font-black text-gray-400 text-[11px] uppercase tracking-widest mb-4 flex items-center gap-2 border-b pb-2">
            <FileCheck size={14} /> לוגיסטיקה ומסמכים
          </h4>
          <div className="grid grid-cols-3 gap-4">
            <div className={`p-4 rounded-2xl border flex flex-col items-center gap-2 ${evacuee.hasPet ? 'bg-amber-50 border-amber-200' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
              <Dog size={24} className={evacuee.hasPet ? 'text-amber-600' : 'text-gray-400'} />
              <span className="text-[10px] font-black">{evacuee.hasPet ? 'יש בע"ח' : 'אין בע"ח'}</span>
            </div>
            <div className={`p-4 rounded-2xl border flex flex-col items-center gap-2 ${evacuee.hasVehicles ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
              <Car size={24} className={evacuee.hasVehicles ? 'text-blue-600' : 'text-gray-400'} />
              <span className="text-[10px] font-black">{evacuee.hasVehicles ? 'יש רכב' : 'אין רכב'}</span>
            </div>
            <div className={`p-4 rounded-2xl border flex flex-col items-center gap-2 ${evacuee.hasDocuments ? 'bg-emerald-50 border-emerald-200' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
              <FileCheck size={24} className={evacuee.hasDocuments ? 'text-emerald-600' : 'text-gray-400'} />
              <span className="text-[10px] font-black">{evacuee.hasDocuments ? 'יש מסמכים' : 'אין מסמכים'}</span>
            </div>
          </div>
        </section>

        {/* Health & Nutrition Section */}
        <section className="bg-rose-50/30 p-5 rounded-3xl border border-rose-100">
          <h4 className="font-black text-rose-800 text-[11px] uppercase tracking-widest mb-4 flex items-center gap-2 border-b border-rose-100 pb-2">
            <HeartPulse size={14} /> בריאות ותזונה
          </h4>
          <div className="space-y-4">
             <div className="flex items-start gap-3">
              <Utensils size={18} className="text-rose-600 mt-0.5" />
              <div>
                <div className="text-sm font-black text-gray-900">העדפות תזונה: {evacuee.nutritionalPreferences || 'רגיל'}</div>
                <div className="text-xs text-rose-700 font-bold">רגישויות: {evacuee.foodSensitivity || 'אין'}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <HeartPulse size={18} className="text-rose-600 mt-0.5" />
              <div>
                <div className="text-sm font-black text-gray-900">ביטוח בריאות: {evacuee.healthInsurance || 'לא ידוע'}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Accessibility size={18} className="text-rose-600 mt-0.5" />
              <div>
                <div className="text-sm font-black text-gray-900">צרכים מיוחדים</div>
                <div className="text-xs text-gray-600">{evacuee.specialNeeds || 'אין דרישות מיוחדות'}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Notes Section */}
        {evacuee.notes && (
          <section>
            <h4 className="font-black text-gray-400 text-[11px] uppercase tracking-widest mb-4 flex items-center gap-2 border-b pb-2">
               הערות מנהל
            </h4>
            <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100 text-sm text-yellow-900 font-medium">
              {evacuee.notes}
            </div>
          </section>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex gap-3">
        <button className="flex-1 bg-gray-900 text-white font-black py-4 rounded-2xl hover:bg-gray-800 transition-all shadow-lg active:scale-95">
          ערוך פרטי מפונה
        </button>
        <button className="w-16 bg-gray-100 text-gray-600 font-black py-4 rounded-2xl hover:bg-gray-200 transition-all flex items-center justify-center">
          <Phone size={20} />
        </button>
      </div>
    </div>
  );
};
