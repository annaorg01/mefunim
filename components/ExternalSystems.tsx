
import React from 'react';
import { Share2, FileText, Users, CreditCard, Cpu } from 'lucide-react';

export const ExternalSystems: React.FC = () => {
  const systems = [
    { name: 'מס"ר', color: 'bg-blue-600', icon: <Users size={16} /> },
    { name: 'יחד', color: 'bg-purple-600', icon: <Share2 size={16} /> },
    { name: 'מס רכוש', color: 'bg-emerald-600', icon: <FileText size={16} /> },
    { name: 'איגוד המנמרים', color: 'bg-cyan-600', icon: <Cpu size={16} /> },
    { name: 'ביטוח לאומי', color: 'bg-orange-600', icon: <CreditCard size={16} /> },
  ];

  return (
    <div className="flex flex-col gap-2 p-4 bg-white border-b sticky top-0 z-20 shadow-sm">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-black text-gray-400 uppercase tracking-widest">סנכרון מערכות חיצוניות:</span>
        <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded">טווח: 12-18 ביולי</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {systems.map((sys) => (
          <button
            key={sys.name}
            className={`${sys.color} text-white px-3 py-1.5 rounded-xl text-[12px] font-black flex items-center gap-2 hover:scale-105 transition-all shadow-md active:scale-95`}
            onClick={() => alert(`מבצע סנכרון עם ${sys.name} עבור תקופת 12-18 ביולי...`)}
          >
            {sys.icon}
            {sys.name}
          </button>
        ))}
      </div>
    </div>
  );
};
