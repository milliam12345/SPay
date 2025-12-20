export type EProvinceState = string;  
export type EDistrictState = string;  
export type ESectorState = string;  
export type EPayment = "PAID" | "UNPAID" | "CANCELED"; 
export type ERole = "ADMIN" | "MANAGER" | "ACCOUNTANT"; 

export interface Location {
  id?: number;
  provinceState: EProvinceState;
  districtState: EDistrictState;
  sectorState: ESectorState;
  cell: string;
  village: string;
}

export interface Services {
  id: string;
  names: string;
  price: number;
  serviceStatus: boolean;
}

export interface Producer {
  id: string;
  names: string;
  email: string;
  phoneNumber: string;
  services: Services[];
}

export interface Payment {
  id: string;
  clientName: string;
  clientPhoneNumber: string;
  producer: Producer;
  services: Services;
  nbrServices: number;
  amount: number;
  paymentStatus: EPayment;
  paymentDate: string; 
}

export interface Users {
  id: string;
  names: string;
  password?: string;
  role: ERole;
  email: string;
  phoneNumber: string;
  location: Location;
}
