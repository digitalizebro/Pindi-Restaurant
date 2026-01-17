import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Star, Wifi, Car, Accessibility, Wine, Coffee, UtensilsCrossed, Users, Heart, Flame, Beer, MessageCircle, Menu, X } from 'lucide-react';

function App() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleWhatsAppBooking = () => {
    window.open('https://wa.me/919818739131', '_blank');
  };

  const handleCall = () => {
    window.location.href = 'tel:+919818739131';
  };

  const handleDirections = () => {
    window.open('https://maps.google.com/?q=16+Pandara+Rd+Pandara+Flats+Market+New+Delhi+Delhi+110003', '_blank');
  };

  const features: Array<{icon: React.ElementType, title: string, description: string}> = [
    { icon: Flame, title: "Fireplace", description: "Cozy ambiance" },
    { icon: Beer, title: "Great Beer Selection", description: "Wide variety" },
    { icon: Coffee, title: "Great Coffee", description: "Premium blends" },
    { icon: Wine, title: "Great Wine List", description: "Curated selection" },
    { icon: UtensilsCrossed, title: "Rooftop Seating", description: "Scenic views" },
    { icon: Users, title: "Private Dining", description: "Special occasions" },
  ];

  const highlights: string[] = [
    "Wheelchair Accessible",
    "Free Wi-Fi",
    "Family Friendly",
    "LGBTQ+ Friendly",
    "Halal Food",
    "Vegan & Vegetarian Options",
    "Kids Menu",
    "Takeaway & Delivery",
  ];

  const navItems: Array<{label: string, id: string}> = [
    { label: "Home", id: "home" },
    { label: "Features", id: "features" },
    { label: "Facilities", id: "facilities" },
    { label: "Menu", id: "menu" },
    { label: "Hours", id: "hours" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className={`rounded-full p-2 transition-colors ${
                scrolled ? 'bg-orange-600' : 'bg-white'
              }`}>
                <UtensilsCrossed className={`w-6 h-6 ${
                  scrolled ? 'text-white' : 'text-orange-600'
                }`} />
              </div>
              <span className={`text-xl font-bold ${
                scrolled ? 'text-gray-900' : 'text-white'
              }`}>
                Pindi Restaurant
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-medium transition-colors ${
                    scrolled 
                      ? 'text-gray-700 hover:text-orange-600' 
                      : 'text-white hover:text-orange-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={handleWhatsAppBooking}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg flex items-center gap-2 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className={scrolled ? 'text-gray-900 w-6 h-6' : 'text-white w-6 h-6'} />
              ) : (
                <Menu className={scrolled ? 'text-gray-900 w-6 h-6' : 'text-white w-6 h-6'} />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-lg">
              <div className="px-4 py-3 space-y-3">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left text-gray-700 hover:text-orange-600 font-medium py-2"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={handleWhatsAppBooking}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Book via WhatsApp
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="relative bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700 overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMC41Ii8+PC9nPjwvc3ZnPg==')] opacity-20"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-white rounded-full p-4 shadow-lg">
                <UtensilsCrossed className="w-10 h-10 text-orange-600" />
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              Pindi Restaurant
              <span className="block text-3xl sm:text-4xl lg:text-5xl mt-2 text-orange-100">Delhi</span>
            </h1>

            <p className="text-xl sm:text-2xl text-orange-100 mb-6">
              Classic North Indian Cuisine
            </p>

            <div className="flex items-center justify-center gap-4 mb-8 flex-wrap">
              <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                <Star className="w-5 h-5 text-yellow-300 fill-yellow-300 mr-1" />
                <span className="font-semibold text-white">4.2</span>
                <span className="text-orange-100 ml-1">(3,369 reviews)</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                <span className="font-semibold text-white">₹₹</span>
                <span className="text-orange-100 ml-2">Moderate Pricing</span>
              </div>
            </div>

            <p className="text-lg text-orange-100 max-w-2xl mx-auto mb-8">
              Renowned for our extensive range of chicken dishes and authentic North Indian flavors. Experience fine dining in a cozy, welcoming atmosphere.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsAppBooking}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Book via WhatsApp
              </button>
              <button
                onClick={handleCall}
                className="bg-white hover:bg-gray-100 text-orange-600 font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Features Grid */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Why Dine With Us
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1"
              >
                <div className="bg-white rounded-full w-14 h-14 flex items-center justify-center mb-4 shadow-md">
                  <feature.icon className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section id="facilities" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Our Facilities
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-4 shadow-md text-center hover:shadow-lg transition-shadow duration-200"
              >
                <Heart className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-900">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Options */}
      <section id="menu" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-12">
            Dining Options
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Dine-In</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  Breakfast, Brunch, Lunch & Dinner
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  Table Service
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  Rooftop Seating Available
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  Private Dining Rooms
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Off-Premise</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  No-Contact Delivery
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  Drive-Through
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  Takeaway
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  Catering Services
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hours & Location */}
      <section id="hours" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Hours */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-orange-100 rounded-full p-3">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Opening Hours</h2>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-3 border-b border-gray-100">
                  <span className="font-medium text-gray-900">Monday - Sunday</span>
                  <span className="text-orange-600 font-semibold">12:00 PM - 1:00 AM</span>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Open 7 days a week. Reservations recommended for lunch and dinner.
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-orange-100 rounded-full p-3">
                  <MapPin className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Location</h2>
              </div>

              <address className="not-italic text-gray-700 mb-4">
                <p className="font-semibold text-lg text-gray-900 mb-2">Pandara Market</p>
                <p>16, Pandara Rd, Pandara Flats</p>
                <p>Market, New Delhi</p>
                <p>Delhi 110003</p>
              </address>

              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <button
                  onClick={handleDirections}
                  className="flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
                >
                  <MapPin className="w-5 h-5" />
                  Get Directions
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2 text-gray-600">
                  <Car className="w-5 h-5" />
                  <span className="text-sm">Free parking available (limited spaces)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Updated CTA Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-orange-600 via-amber-600 to-orange-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 sm:p-12 shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Reserve Your Table Today
            </h2>
            <p className="text-xl text-orange-50 mb-8">
              Experience authentic North Indian cuisine in a warm, welcoming atmosphere
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleWhatsAppBooking}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Book via WhatsApp
              </button>
              <button
                onClick={handleCall}
                className="bg-white hover:bg-gray-100 text-orange-600 font-semibold px-8 py-4 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                098187 39131
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Pindi Restaurant Delhi</h3>
              <p className="text-gray-400">
                Serving authentic North Indian cuisine since establishment. Known for our extensive range of chicken dishes.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <button 
                    onClick={() => scrollToSection('menu')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Menu
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('hours')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Reservations
                  </button>
                </li>
                <li className="hover:text-white cursor-pointer transition-colors">Order Online</li>
                <li className="hover:text-white cursor-pointer transition-colors">Catering</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  098187 39131
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Pandara Market, New Delhi
                </li>
                <li className="flex items-center gap-2">
                  <Wifi className="w-4 h-4" />
                  Free Wi-Fi Available
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Pindi Restaurant Delhi. All rights reserved.</p>
            <div className="flex items-center justify-center gap-4 mt-4 flex-wrap">
              <span className="flex items-center gap-1">
                <Accessibility className="w-4 h-4" />
                Wheelchair Accessible
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-4 h-4" />
                LGBTQ+ Friendly
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                Family Friendly
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
