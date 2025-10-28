
export interface Service {
  id: number;
  name: string;
  price: number;
  duration: number;
}

export interface Professional {
  id: number;
  name: string;
  title: string;
}

export interface Appointment {
  clientName: string;
  professional: Professional;
  service: Service;
  date: string;
  time: string;
}
