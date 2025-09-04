
import React, { useState, useEffect } from 'react';
import { generatePortfolioContent } from './services/geminiService';
import type { PortfolioData } from './types';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Loader from './components/Loader';

const App: React.FC = () => {
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await generatePortfolioContent();
        setPortfolioData(data);
      } catch (e) {
        console.error("Failed to generate portfolio content:", e);
        setError("Failed to load portfolio content. Please check your API key and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-100">
        <div className="text-center p-8 bg-white shadow-lg rounded-lg">
          <h2 className="text-2xl font-bold text-red-600 mb-4">An Error Occurred</h2>
          <p className="text-slate-600">{error}</p>
        </div>
      </div>
    );
  }

  if (!portfolioData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main>
        <HeroSection heroData={portfolioData.homepage.hero} />
        <ServicesSection servicesData={portfolioData.servicesPage.packages} />
        <AboutSection aboutData={portfolioData.aboutPage} personalInfo={portfolioData.personalInfo} />
        <TestimonialsSection testimonialsData={portfolioData.homepage.testimonials} />
        <FaqSection faqData={portfolioData.homepage.faqs} />
        <ContactSection finalCta={portfolioData.homepage.finalCta} formAutoReply={portfolioData.formAutoReply}/>
      </main>
      <Footer personalInfo={portfolioData.personalInfo} />
    </div>
  );
};

export default App;
