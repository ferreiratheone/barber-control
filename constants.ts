import type { Service, Professional } from './types';

export const SERVICES: Service[] = [
  { id: 1, name: 'Corte c/ Sobrancelha', price: 35.00, duration: 35 },
  { id: 2, name: 'Corte c/ Barba', price: 55.00, duration: 50 },
  { id: 3, name: 'Corte c/ Bigode', price: 40.00, duration: 30 },
  { id: 4, name: 'Pezinho + Sobrancelha', price: 15.00, duration: 15 },
  { id: 5, name: 'Desenho', price: 15.00, duration: 20 },
  { id: 6, name: 'Pigmentação', price: 15.00, duration: 20 },
  { id: 7, name: 'Alisante', price: 20.00, duration: 25 },
  { id: 8, name: 'Luzes', price: 50.00, duration: 60 },
  { id: 9, name: 'Progressiva', price: 50.00, duration: 60 },
];

export const PROFESSIONALS: Professional[] = [
  { id: 1, name: 'Gustavo Reis', title: 'Profissional Especializado' },
];

export const TIME_SLOTS: string[] = [
  '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30'
];
