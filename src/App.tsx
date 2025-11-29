import React from 'react';
import Navbar from './components/Navbar';
import Dock from './components/Dock';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Features from './components/Features';
import Benefits from './components/Benefits';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';

const App: React.FC = () => {
    return (
        <main className="relative w-full overflow-hidden">
            <Navbar />

            <div id="home">
                <Hero />
            </div>
            <div id="mission">
                <Mission />
            </div>
            <div id="features">
                <Features />
            </div>
            <div id="benefits">
                <Benefits />
            </div>
            <div id="testimonials">
                <Testimonials />
            </div>
            <div id="pricing">
                <CTA />
            </div>

            <Dock />
        </main>
    );
};

export default App;
