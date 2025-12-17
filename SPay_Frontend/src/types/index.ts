export type EProvinceState = string; // Placeholder for actual enum
export type EDistrictState = string; // Placeholder for actual enum
export type ESectorState = string; // Placeholder for actual enum
export type EPayment = "PENDING" | "COMPLETED" | "FAILED"; // Adapt as needed
export type ERole = "ADMIN" | "USER" | "PRODUCER"; // Adapt as needed

export interface Location {
  id?: number;
  provinceState: EProvinceState;
  districtState: EDistrictState;
  sectorState: ESectorState;
  cell: string;
  village: string;
}

export interface Services {
  id: number;
  names: string;
  price: number;
  serviceStatus: boolean;
}

export interface Producer {
  id: number;
  names: string;
  email: string;
  phoneNumber: string;
  services: Services[];
}

export interface Payment {
  id: number;
  clientName: string;
  clientPhoneNumber: string;
  producer: Producer;
  services: Services;
  amount: number;
  paymentStatus: EPayment;
  paymentDate: string; // ISO Date string
}

export interface Users {
  id: number;
  names: string;
  password?: string;
  role: ERole;
  email: string;
  phoneNumber: string;
  location: Location;
}
