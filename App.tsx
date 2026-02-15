import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="font-mono antialiased text-paper bg-void">
      <Navbar />
      <main className="relative z-10 flex flex-col gap-0">
        <Hero />
        <WhyChooseUs />
        <Services />
        <Portfolio />
        <Process />
      </main>
      <Footer />
    </div>
  );
};

export default App;