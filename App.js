import React, { useEffect, useState } from 'react';
import './App.css';
import Navbar from './Components/Navbar';
import HeroSection from './Components/HeroSection';
import Home from './Components/Home';
import Product from './Components/Product';
import About from './Components/About';
import Cart from './Components/Cart';
import Contact from './Components/Contact';
import Footer from './Components/Footer';

function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    // Global scroll animation using Intersection Observer
    useEffect(() => {
        if (!loading) {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('active');
                        }
                    });
                },
                { 
                    threshold: 0.1,
                    rootMargin: '0px 0px -50px 0px'
                }
            );
            
            const elements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale');
            elements.forEach((el) => observer.observe(el));
            
            return () => {
                elements.forEach((el) => observer.unobserve(el));
            };
        }
    }, [loading]);

    return (
        <div>
            {loading ? (
                <div className="loader-container">
                    <div className="loader">
                        <span className="cake-emoji">🍰</span>
                        <div className="loader-text">Loading KSP Cake...</div>
                        <div className="progress-bar"></div>
                    </div>
                </div>
            ) : (
                <div className="app-entrance">
                    <Navbar />
                    <HeroSection />
                    <Product />
                    <Home />
                    <About />
                    <Cart />
                    <Contact />
                    <Footer />
                </div>
            )}
        </div>
    );
}

export default App;