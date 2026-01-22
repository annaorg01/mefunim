
import React from 'react';
import { Evacuee, EvacuationStatus, BuildingStatus } from '../types';
import { MapPin, Users, Home, ClipboardList, AlertCircle, CheckCircle2 } from 'lucide-react';

interface Props {
  evacuee: Evacuee;
  isSelected: boolean;
  onClick: () => void;
}

export const EvacueeCard: React.FC<Props> = ({ evacuee, isSelected, onClick }) => {
  const getBuildingStatusColor = (status: BuildingStatus) => {
    switch (status) {
      case BuildingStatus.INTACT: return 'bg-green-100 text-green-800';
      case BuildingStatus.MINOR_DAMAGE: return 'bg-yellow-100 text-yellow-800';
      case BuildingStatus.SEVERE_DAMAGE: return 'bg-orange-100 text-orange-800';
      case BuildingStatus.DESTROYED: return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div 
      onClick={onClick}
      className={`p-4 border-b hover:bg-blue-50 cursor-pointer transition-colors relative ${isSelected ? 'bg-blue-50 border-r-4 border-r-blue-600' : 'bg-white'}`}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex flex-col">
          <h3 className="font-bold text-lg text-gray-900">{evacuee.firstName} {evacuee.lastName}</h3>
          <div className="flex items-center gap-1 mt-0.5">
            {evacuee.status === EvacuationStatus.SAFE ? (
              <span className="text-emerald-600 flex items-center gap-1 text-xs font-bold">
                <CheckCircle2 size={12} /> מוגדר כבטוח
              </span>
            ) : (
              <span className="text-red-600 flex items-center gap-1 text-xs font-bold">
                <AlertCircle size={12} /> מוגדר כנעדר
              </span>
            )}
          </div>
        </div>
        <span className={`text-[10px] px-2 py-1 rounded-full font-bold shadow-sm ${getBuildingStatusColor(evacuee.buildingStatus)}`}>
          {evacuee.buildingStatus}
        </span>
      </div>
      
      <div className="space-y-1 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <MapPin size={14} className="text-gray-400" />
          <span>{evacuee.street} {evacuee.houseNumber}</span>
        </div>
        <div className="flex items-center gap-2">
          <Home size={14} className="text-gray-400" />
          <span>שהייה: {evacuee.stayPlace || 'לא ידוע'}</span>
        </div>
        <div className="flex items-center gap-4 mt-2">
          <div className="flex items-center gap-1">
            <Users size={14} className="text-gray-400" />
            <span className="font-semibold">{evacuee.familySize} נפשות</span>
          </div>
          <div className="flex items-center gap-1">
            <ClipboardList size={14} className="text-gray-400" />
            <span>תביעה: {evacuee.propertyTaxClaimStatus}</span>
          </div>
        </div>
      </div>
      
      {evacuee.specialNeeds && evacuee.specialNeeds !== "ללא" && (
        <div className="mt-3">
          <span className="text-[10px] bg-red-50 text-red-600 px-1.5 py-0.5 rounded border border-red-100 font-bold">
            צרכים מיוחדים
          </span>
        </div>
      )}
    </div>
  );
};
