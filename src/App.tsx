import { useState } from 'react';
import type { Enquiry, OpenEnquiry } from './lib/enquiry';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HaridwarHighlight from './components/HaridwarHighlight';
import Destinations from './components/Destinations';
import Services from './components/Services';
import PilgrimGuide from './components/PilgrimGuide';
import Gallery from './components/Gallery';
import ContactBand from './components/ContactBand';
import Footer from './components/Footer';
import MobileActions from './components/MobileActions';
import EnquiryDialog from './components/EnquiryDialog';
import ChatBot from './components/ChatBot';

export default function App() {
  // null while the form is closed; otherwise the fields to fill in when it opens.
  const [preset, setPreset] = useState<Partial<Enquiry> | null>(null);
  const openEnquiry: OpenEnquiry = (fields = {}) => setPreset(fields);

  return (
    <>
      <Navbar onEnquire={openEnquiry} />
      <main>
        <Hero onEnquire={openEnquiry} />
        <HaridwarHighlight onEnquire={openEnquiry} />
        <Destinations onEnquire={openEnquiry} />
        <Services />
        <PilgrimGuide />
        <Gallery />
        <ContactBand onEnquire={openEnquiry} />
      </main>
      <Footer onEnquire={openEnquiry} />
      <MobileActions onEnquire={openEnquiry} />
      <ChatBot onEnquire={openEnquiry} />
      {preset && <EnquiryDialog preset={preset} onClose={() => setPreset(null)} />}
    </>
  );
}
