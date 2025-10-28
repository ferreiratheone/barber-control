
import React, { useState } from 'react';
import Header from './components/Header';
import Services from './components/Services';
import Team from './components/Team';
import Scheduler from './components/Scheduler';
import Footer from './components/Footer';
import ConfirmationModal from './components/ConfirmationModal';
import type { Appointment } from './types';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointmentDetails, setAppointmentDetails] = useState<Appointment | null>(null);

  const handleAppointmentConfirmed = (details: Appointment) => {
    setAppointmentDetails(details);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setAppointmentDetails(null);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-12 sm:py-16 lg:py-20 space-y-16 sm:space-y-24">
        <Services />
        <Team />
        <Scheduler onConfirmAppointment={handleAppointmentConfirmed} />
      </main>
      <Footer />
      {isModalOpen && appointmentDetails && (
        <ConfirmationModal
          appointment={appointmentDetails}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;
