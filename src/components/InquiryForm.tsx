import { useState, useEffect } from 'react';
import { Send, CheckCircle2, User, Mail, Phone, Compass, Briefcase, PlaneTakeoff, Car } from 'lucide-react';
import { TRAVEL_PACKAGES } from '../data/packages';

interface InquiryFormProps {
  darkMode: boolean;
  prefilledPackage: string;
}

type TabType = 'travel' | 'hotel' | 'flight' | 'cab';

export default function InquiryForm({ darkMode, prefilledPackage }: InquiryFormProps) {
  const [activeTab, setActiveTab] = useState<TabType>('travel');
  
  // Common Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  // Travel Tab Fields
  const [selectedPackage, setSelectedPackage] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState(1);

  // Hotel Tab Fields
  const [hotelCity, setHotelCity] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState(1);

  // Flight Tab Fields
  const [flyFrom, setFlyFrom] = useState('');
  const [flyTo, setFlyTo] = useState('');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [flightClass, setFlightClass] = useState('Economy');
  const [passengers, setPassengers] = useState(1);

  // Cab Tab Fields
  const [pickupLoc, setPickupLoc] = useState('');
  const [dropLoc, setDropLoc] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [tripType, setTripType] = useState('One-way');
  const [carType, setCarType] = useState('Sedan');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [refId, setRefId] = useState('');

  // Prefill package/service name if selected from grid
  useEffect(() => {
    if (prefilledPackage) {
      // Check if it's a package
      const packageExists = TRAVEL_PACKAGES.some(p => p.title === prefilledPackage);
      if (packageExists) {
        setActiveTab('travel');
        setSelectedPackage(prefilledPackage);
      } else if (prefilledPackage.toLowerCase().includes('flight')) {
        setActiveTab('flight');
      } else if (prefilledPackage.toLowerCase().includes('hotel')) {
        setActiveTab('hotel');
      } else if (prefilledPackage.toLowerCase().includes('cab')) {
        setActiveTab('cab');
      }
      
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [prefilledPackage]);

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    // Common validations
    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Valid email is required';
    if (!phone.trim() || !/^\+?[0-9\s-]{10,14}$/.test(phone)) newErrors.phone = 'Valid phone number is required';

    // Tab-specific validations
    if (activeTab === 'travel') {
      if (!selectedPackage) newErrors.selectedPackage = 'Please select a package';
      if (!travelDate) newErrors.travelDate = 'Travel date is required';
      if (travelers < 1) newErrors.travelers = 'Must have at least 1 traveler';
    } else if (activeTab === 'hotel') {
      if (!hotelCity.trim()) newErrors.hotelCity = 'Destination is required';
      if (!checkInDate) newErrors.checkInDate = 'Check-in date is required';
      if (!checkOutDate) newErrors.checkOutDate = 'Check-out date is required';
      if (checkInDate && checkOutDate && checkInDate > checkOutDate) {
        newErrors.checkOutDate = 'Check-out must be after check-in';
      }
    } else if (activeTab === 'flight') {
      if (!flyFrom.trim()) newErrors.flyFrom = 'Origin city is required';
      if (!flyTo.trim()) newErrors.flyTo = 'Destination is required';
      if (!departDate) newErrors.departDate = 'Departure date is required';
      if (departDate && returnDate && departDate > returnDate) {
        newErrors.returnDate = 'Return must be after departure';
      }
    } else if (activeTab === 'cab') {
      if (!pickupLoc.trim()) newErrors.pickupLoc = 'Pick-up location is required';
      if (!dropLoc.trim()) newErrors.dropLoc = 'Drop-off location is required';
      if (!pickupDate) newErrors.pickupDate = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const generatedRef = 'TS-' + Math.floor(100000 + Math.random() * 900000);
      setRefId(generatedRef);
      setShowSuccessModal(true);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setSelectedPackage('');
    setTravelDate('');
    setTravelers(1);
    setHotelCity('');
    setCheckInDate('');
    setCheckOutDate('');
    setRooms(1);
    setGuests(1);
    setFlyFrom('');
    setFlyTo('');
    setDepartDate('');
    setReturnDate('');
    setFlightClass('Economy');
    setPassengers(1);
    setPickupLoc('');
    setDropLoc('');
    setPickupDate('');
    setTripType('One-way');
    setCarType('Sedan');
    setErrors({});
    setShowSuccessModal(false);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background decoration */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-brand-gold-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-brand-accent-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight font-display">
            Plan Your Next <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-500 to-brand-accent-400">Adventure</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 dark:text-gray-400 font-light max-w-xl mx-auto">
            Choose a service tab below, fill out the simple single-step form, and our Civil Lines travel desk will design your quotes.
          </p>
        </div>

        {/* Dynamic Service Tabs */}
        <div className="grid grid-cols-2 md:flex md:justify-center gap-2 mb-8 max-w-xl mx-auto">
          {[
            { id: 'travel', name: 'Travel Packages', icon: <Compass className="h-4 w-4" /> },
            { id: 'hotel', name: 'Hotels', icon: <Briefcase className="h-4 w-4" /> },
            { id: 'flight', name: 'Flights', icon: <PlaneTakeoff className="h-4 w-4" /> },
            { id: 'cab', name: 'Cabs', icon: <Car className="h-4 w-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as TabType);
                setErrors({});
              }}
              className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer border ${
                activeTab === tab.id
                  ? 'bg-brand-gold-500 text-brand-dark border-transparent shadow-gold-glow scale-[1.02]'
                  : 'bg-white/50 dark:bg-white/5 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-white/10 hover:text-brand-gold-600 dark:hover:text-brand-gold-400'
              }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Single-Step Form Container */}
        <div
          className={`rounded-3xl p-8 sm:p-10 ${
            darkMode ? 'card-premium-dark' : 'card-premium-light'
          }`}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Dynamic Form Sections based on Tab */}
            {activeTab === 'travel' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in">
                <div className="sm:col-span-3">
                  <h3 className="text-sm font-bold text-brand-gold-500 uppercase tracking-widest mb-1 flex items-center">
                    <Compass className="h-4 w-4 mr-1.5" /> Package Preference
                  </h3>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Select Tour Package
                  </label>
                  <select
                    value={selectedPackage}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.selectedPackage ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  >
                    <option value="" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Choose a package...</option>
                    {TRAVEL_PACKAGES.map(p => (
                      <option key={p.id} value={p.title} className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">
                        {p.title} ({p.duration})
                      </option>
                    ))}
                    <option value="Custom Spiritual Tour" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Custom Tour / Route (Describe in Notes)</option>
                  </select>
                  {errors.selectedPackage && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.selectedPackage}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Travelers
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={travelers}
                    onChange={(e) => setTravelers(parseInt(e.target.value) || 1)}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.travelers ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.travelers && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.travelers}</p>}
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Travel Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.travelDate ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.travelDate && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.travelDate}</p>}
                </div>
              </div>
            )}

            {activeTab === 'hotel' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in">
                <div className="sm:col-span-3">
                  <h3 className="text-sm font-bold text-brand-gold-500 uppercase tracking-widest mb-1 flex items-center">
                    <Briefcase className="h-4 w-4 mr-1.5" /> Hotel Reservation
                  </h3>
                </div>
                <div className="sm:col-span-3">
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Destination City / Hotel Name
                  </label>
                  <input
                    type="text"
                    value={hotelCity}
                    onChange={(e) => setHotelCity(e.target.value)}
                    placeholder="e.g. Bodhgaya, Alleppey, London..."
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.hotelCity ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.hotelCity && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.hotelCity}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.checkInDate ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.checkInDate && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.checkInDate}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    min={checkInDate || new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.checkOutDate ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.checkOutDate && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.checkOutDate}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                      Rooms
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={rooms}
                      onChange={(e) => setRooms(parseInt(e.target.value) || 1)}
                      className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                        darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                      Guests
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                      className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                        darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                      }`}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'flight' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in">
                <div className="sm:col-span-3">
                  <h3 className="text-sm font-bold text-brand-gold-500 uppercase tracking-widest mb-1 flex items-center">
                    <PlaneTakeoff className="h-4 w-4 mr-1.5" /> Flight Reservation
                  </h3>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Depart From (City)
                  </label>
                  <input
                    type="text"
                    value={flyFrom}
                    onChange={(e) => setFlyFrom(e.target.value)}
                    placeholder="e.g. Prayagraj"
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.flyFrom ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.flyFrom && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.flyFrom}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Fly To (City)
                  </label>
                  <input
                    type="text"
                    value={flyTo}
                    onChange={(e) => setFlyTo(e.target.value)}
                    placeholder="e.g. Dubai"
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.flyTo ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.flyTo && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.flyTo}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Passengers
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={passengers}
                    onChange={(e) => setPassengers(parseInt(e.target.value) || 1)}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Departure Date
                  </label>
                  <input
                    type="date"
                    value={departDate}
                    onChange={(e) => setDepartDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.departDate ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.departDate && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.departDate}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Return Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    min={departDate || new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.returnDate ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.returnDate && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.returnDate}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Travel Class
                  </label>
                  <select
                    value={flightClass}
                    onChange={(e) => setFlightClass(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    }`}
                  >
                    <option value="Economy" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Economy</option>
                    <option value="Premium Economy" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Premium Economy</option>
                    <option value="Business" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Business Class</option>
                    <option value="First" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">First Class</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'cab' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in">
                <div className="sm:col-span-3">
                  <h3 className="text-sm font-bold text-brand-gold-500 uppercase tracking-widest mb-1 flex items-center">
                    <Car className="h-4 w-4 mr-1.5" /> Car Rental & Cabs
                  </h3>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Pick-up Location
                  </label>
                  <input
                    type="text"
                    value={pickupLoc}
                    onChange={(e) => setPickupLoc(e.target.value)}
                    placeholder="e.g. Prayagraj Airport"
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.pickupLoc ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.pickupLoc && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.pickupLoc}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Drop-off Location
                  </label>
                  <input
                    type="text"
                    value={dropLoc}
                    onChange={(e) => setDropLoc(e.target.value)}
                    placeholder="e.g. Civil Lines office"
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.dropLoc ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.dropLoc && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.dropLoc}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Pick-up Date
                  </label>
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.pickupDate ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                  {errors.pickupDate && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.pickupDate}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Trip Option
                  </label>
                  <select
                    value={tripType}
                    onChange={(e) => setTripType(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    }`}
                  >
                    <option value="One-way" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">One-Way Trip</option>
                    <option value="Round-trip" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Round-Trip Outstation</option>
                    <option value="Local Hourly" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Local Package (8hr / 80km)</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                    Preferred Vehicle Class
                  </label>
                  <select
                    value={carType}
                    onChange={(e) => setCarType(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    }`}
                  >
                    <option value="Hatchback" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Compact Hatchback (WagonR, Swift)</option>
                    <option value="Sedan" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Comfort Sedan (Dzire, Etios)</option>
                    <option value="SUV" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Premium SUV (Ertiga, Innova)</option>
                    <option value="Luxury" className="bg-white dark:bg-brand-cardDark text-gray-800 dark:text-white">Luxury Segment (Fortuner, Crysta)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Divider between dynamic fields and contact info */}
            <div className="border-t border-gray-200 dark:border-slate-800 pt-6">
              <h3 className="text-sm font-bold text-brand-gold-500 uppercase tracking-widest mb-4 flex items-center">
                <User className="h-4 w-4 mr-1.5" /> Passenger & Contact Details
              </h3>
            </div>

            {/* Common Contact Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-gold-500" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Vikram Verma"
                    className={`w-full pl-11 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.name ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                </div>
                {errors.name && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-gold-500" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98385 09666"
                    className={`w-full pl-11 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.phone ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                </div>
                {errors.phone && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-gold-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. vikram@gmail.com"
                    className={`w-full pl-11 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none ${
                      darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                    } ${errors.email ? 'border-red-500 ring-2 ring-red-500/20' : ''}`}
                  />
                </div>
                {errors.email && <p className="mt-1 text-[11px] font-bold text-red-500">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
                Special Requests / Notes
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe hotel classes (3/4/5-star), custom routes, flight timing preferences, or driver languages..."
                className={`w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-brand-gold-500/50 bg-transparent text-gray-800 dark:text-white transition-all focus:outline-none resize-none ${
                  darkMode ? 'border-slate-800 bg-brand-dark' : 'border-gray-200 bg-white'
                }`}
              />
            </div>

            {/* Submission Button */}
            <div className="pt-4 border-t border-gray-150 dark:border-slate-800/80 flex justify-end">
              <button
                type="submit"
                className="flex items-center space-x-2 px-10 py-3.5 rounded-xl font-bold bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-dark shadow-gold-glow transition-all active:scale-95 cursor-pointer"
              >
                <span>Submit Booking Request</span>
                <Send className="h-4.5 w-4.5" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Confirmation Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={resetForm} />
          
          <div
            className={`relative w-full max-w-md rounded-3xl p-8 border text-center shadow-2xl z-10 transition-all ${
              darkMode ? 'bg-brand-cardDark border-slate-800 text-white shadow-glass-dark' : 'bg-white border-gray-150 text-slate-800 shadow-glass-light'
            }`}
          >
            <div className="mx-auto w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-black font-display mb-2">Request Placed!</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 font-light mb-6">
              Thank you, <span className="font-bold text-gray-800 dark:text-white">{name}</span>. Your {activeTab.toUpperCase()} booking inquiry has been queued.
            </p>

            <div className="bg-gray-100 dark:bg-brand-dark/50 p-4 rounded-2xl mb-6 text-left space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Reference ID:</span>
                <span className="font-mono font-bold text-brand-gold-500">{refId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Booking Category:</span>
                <span className="font-bold text-gray-700 dark:text-gray-250 uppercase tracking-widest">{activeTab}</span>
              </div>
              
              {activeTab === 'travel' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Package Title:</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{selectedPackage}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Travel Details:</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{travelDate} • {travelers} Guests</span>
                  </div>
                </>
              )}

              {activeTab === 'hotel' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Destination City:</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{hotelCity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Dates & Capacity:</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{checkInDate} to {checkOutDate} ({rooms} R, {guests} G)</span>
                  </div>
                </>
              )}

              {activeTab === 'flight' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Route & Class:</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{flyFrom} to {flyTo} ({flightClass})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Date & Pax:</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{departDate} {returnDate ? `to ${returnDate}` : ''} ({passengers} Pax)</span>
                  </div>
                </>
              )}

              {activeTab === 'cab' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Route details:</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{pickupLoc} to {dropLoc}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Vehicle details:</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-200">{carType} ({tripType}) • {pickupDate}</span>
                  </div>
                </>
              )}
            </div>

            <p className="text-xs text-gray-400 mb-8 font-light leading-relaxed">
              Our travel managers are preparing custom slide estimates. Details have been sent to **{email}**. We will call you at **{phone}** within 1 hour.
            </p>

            <button
              onClick={resetForm}
              className="w-full py-3 rounded-xl font-bold bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-dark shadow-gold-glow transition-all"
            >
              Back to Portal
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
