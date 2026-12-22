import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HaridwarHighlight from './components/HaridwarHighlight';
import Destinations from './components/Destinations';
import Services from './components/Services';
import Gallery from './components/Gallery';
import ContactBand from './components/ContactBand';
import Footer from './components/Footer';
import EnquiryDialog from './components/EnquiryDialog';
import ChatBot from './components/ChatBot';

export default function App() {
  // null while the form is closed; otherwise the destination to preselect ('' for none).
  const [enquiryFor, setEnquiryFor] = useState<string | null>(null);
  const openEnquiry = (destination = '') => setEnquiryFor(destination);

  return (
    <>
      <Navbar onEnquire={openEnquiry} />
      <main>
        <Hero onEnquire={openEnquiry} />
        <HaridwarHighlight onEnquire={openEnquiry} />
        <Destinations onEnquire={openEnquiry} />
        <Services />
        <Gallery />
        <ContactBand onEnquire={openEnquiry} />
      </main>
      <Footer onEnquire={openEnquiry} />
      <ChatBot onEnquire={openEnquiry} />
      {enquiryFor !== null && (
        <EnquiryDialog destination={enquiryFor} onClose={() => setEnquiryFor(null)} />
      )}
    </>
  );
}
