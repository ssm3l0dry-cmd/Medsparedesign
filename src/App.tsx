/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import AppointmentForm from './components/AppointmentForm';
import Footer from './components/Footer';
import ServicesPage from './components/ServicesPage';
import ScrollToTop from './components/ScrollToTop';
import ValueProposition from './components/ValueProposition';
import MeetTheTeam from './components/MeetTheTeam';
import ReviewsPage from './components/ReviewsPage';

function Home() {
  return (
    <>
      <Hero />
      <ValueProposition />
      <Services />
      <AppointmentForm />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-spa-200 selection:text-spa-900 flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/team" element={<MeetTheTeam />} />
          <Route path="/reviews" element={<ReviewsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
