
export enum EvacuationStatus {
  SAFE = 'SAFE',
  MISSING = 'MISSING',
}

export enum BuildingStatus {
  INTACT = 'תקין',
  MINOR_DAMAGE = 'נזק קל',
  SEVERE_DAMAGE = 'נזק כבד',
  DESTROYED = 'נהרס',
}

export interface HotelLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
}

export interface Evacuee {
  id: string;
  firstName: string;
  lastName: string;
  status: EvacuationStatus;
  phone: string;
  street: string;
  houseNumber: string;
  apartment?: string;
  city?: string;
  email?: string;
  age?: string;
  gender?: string;
  familySize: number;
  foodSensitivity?: string;
  nutritionalPreferences?: string;
  specialNeeds?: string;
  healthInsurance?: string;
  hasPet: boolean;
  hasVehicles: boolean;
  hasDocuments: boolean;
  stayPlace?: string;
  residencyCenter?: string;
  notes?: string;
  lat: number;
  lng: number;
  buildingStatus: BuildingStatus;
  propertyTaxClaimStatus: string;
}
