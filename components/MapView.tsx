
import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Evacuee, BuildingStatus, HotelLocation } from '../types';

interface Props {
  evacuees: Evacuee[];
  selectedEvacuee: Evacuee | null;
  onEvacueeSelect: (evacuee: Evacuee) => void;
  hotels: HotelLocation[];
  showHotels: boolean;
}

export const MapView: React.FC<Props> = ({ evacuees, selectedEvacuee, onEvacueeSelect, hotels, showHotels }) => {
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const hotelMarkersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map('map-container', {
        center: [32.0921, 34.9634],
        zoom: 16,
        zoomControl: false
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(mapRef.current);

      L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);
    }

    // Clear old evacuee markers
    Object.values(markersRef.current).forEach((m: any) => {
      if (m && typeof m.remove === 'function') {
        m.remove();
      }
    });
    markersRef.current = {};

    evacuees.forEach(ev => {
      const color = ev.buildingStatus === BuildingStatus.INTACT ? '#22c55e' : 
                    ev.buildingStatus === BuildingStatus.MINOR_DAMAGE ? '#eab308' :
                    ev.buildingStatus === BuildingStatus.SEVERE_DAMAGE ? '#f97316' : '#ef4444';

      const icon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.2);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });

      const marker = L.marker([ev.lat, ev.lng], { icon })
        .addTo(mapRef.current!)
        .on('click', () => onEvacueeSelect(ev));
      
      markersRef.current[ev.id] = marker;
    });

  }, [evacuees, onEvacueeSelect]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear old hotel markers
    hotelMarkersRef.current.forEach(m => m.remove());
    hotelMarkersRef.current = [];

    if (showHotels) {
      hotels.forEach(hotel => {
        const hotelIcon = L.divIcon({
          className: 'hotel-icon',
          html: `<div style="background-color: #4f46e5; width: 32px; height: 32px; border-radius: 10px; border: 2px solid white; box-shadow: 0 4px 15px rgba(0,0,0,0.2); display: flex; items-center; justify-content: center; color: white;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9"/><path d="M9 22V12h6v10"/><path d="M2 10.7L12 2l10 8.7"/></svg>
          </div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 32]
        });

        const marker = L.marker([hotel.lat, hotel.lng], { icon: hotelIcon })
          .addTo(mapRef.current!)
          .bindTooltip(hotel.name, { permanent: false, direction: 'top' });
        
        hotelMarkersRef.current.push(marker);
      });
    }
  }, [hotels, showHotels]);

  useEffect(() => {
    if (selectedEvacuee && mapRef.current) {
      mapRef.current.setView([selectedEvacuee.lat, selectedEvacuee.lng], 18, {
        animate: true
      });
      
      // Highlight selected marker
      Object.keys(markersRef.current).forEach(id => {
        const marker = markersRef.current[id];
        const el = marker.getElement();
        if (el) {
          if (id === selectedEvacuee.id) {
            el.style.transform += ' scale(2.5)';
            el.style.zIndex = '1000';
            el.style.filter = 'drop-shadow(0 0 8px rgba(0,0,0,0.5))';
          } else {
            el.style.transform = el.style.transform.replace(' scale(2.5)', '');
            el.style.zIndex = '1';
            el.style.filter = '';
          }
        }
      });
    }
  }, [selectedEvacuee]);

  return <div id="map-container" className="h-full w-full" />;
};
