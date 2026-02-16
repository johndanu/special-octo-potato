import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Users, Clock, X, Check } from 'lucide-react';

export default function EventListingHomepage() {
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [formData, setFormData] = useState({ name: '', phone: '' });
    const [registrations, setRegistrations] = useState({});
    const [showSuccess, setShowSuccess] = useState(false);
    const [errors, setErrors] = useState({});

    // Hardcoded events
    const events = [
        {
            id: 1,
            title: "Summer Music Festival 2026",
            date: "June 15, 2026",
            time: "6:00 PM - 11:00 PM",
            location: "Central Park, New York",
            category: "Music",
            image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
            description: "An evening of live music featuring local and international artists.",
            availableSeats: 500
        },
        {
            id: 2,
            title: "Tech Innovation Summit",
            date: "July 22, 2026",
            time: "9:00 AM - 5:00 PM",
            location: "Convention Center, San Francisco",
            category: "Technology",
            image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
            description: "Join industry leaders to explore the future of technology and innovation.",
            availableSeats: 300
        },
        {
            id: 3,
            title: "Food & Wine Expo",
            date: "August 10, 2026",
            time: "12:00 PM - 8:00 PM",
            location: "Harbor Square, Seattle",
            category: "Food & Drink",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
            description: "Taste exquisite cuisines and premium wines from around the world.",
            availableSeats: 250
        },
        {
            id: 4,
            title: "Marathon for Charity",
            date: "September 5, 2026",
            time: "7:00 AM - 12:00 PM",
            location: "Downtown, Boston",
            category: "Sports",
            image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&q=80",
            description: "Run for a cause and help raise funds for local charities.",
            availableSeats: 1000
        },
        {
            id: 5,
            title: "Art Gallery Exhibition",
            date: "October 18, 2026",
            time: "10:00 AM - 9:00 PM",
            location: "Modern Art Museum, Chicago",
            category: "Arts",
            image: "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?w=800&q=80",
            description: "Explore contemporary art from emerging and established artists.",
            availableSeats: 200
        },
        {
            id: 6,
            title: "Business Networking Mixer",
            date: "November 12, 2026",
            time: "6:00 PM - 9:00 PM",
            location: "Skyline Lounge, Miami",
            category: "Business",
            image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
            description: "Connect with professionals and expand your business network.",
            availableSeats: 150
        }
    ];

    // Load registrations from localStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem('eventRegistrations');
        if (saved) {
            setRegistrations(JSON.parse(saved));
        }
    }, []);

    // Save registrations to localStorage
    const saveToLocalStorage = (newRegistrations) => {
        localStorage.setItem('eventRegistrations', JSON.stringify(newRegistrations));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleRegister = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const eventId = selectedEvent.id;
        const registration = {
            eventId,
            eventTitle: selectedEvent.title,
            name: formData.name,
            phone: formData.phone,
            registeredAt: new Date().toISOString()
        };

        const newRegistrations = {
            ...registrations,
            [eventId]: [...(registrations[eventId] || []), registration]
        };

        setRegistrations(newRegistrations);
        saveToLocalStorage(newRegistrations);

        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setSelectedEvent(null);
            setFormData({ name: '', phone: '' });
        }, 2000);
    };

    const getRegistrationCount = (eventId) => {
        return registrations[eventId]?.length || 0;
    };

    const isUserRegistered = (eventId) => {
        return registrations[eventId]?.some(reg =>
            reg.phone === formData.phone || reg.name === formData.name
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                EventHub
                            </h1>
                            <p className="text-gray-600 text-sm mt-1">Discover amazing events near you</p>
                        </div>
                        <div className="flex items-center gap-2 bg-indigo-100 px-4 py-2 rounded-full">
                            <Calendar className="w-5 h-5 text-indigo-600" />
                            <span className="text-indigo-900 font-medium">{events.length} Events</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Upcoming Events
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Browse our curated selection of events and register to secure your spot
                    </p>
                </div>

                {/* Events Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event) => {
                        const registeredCount = getRegistrationCount(event.id);
                        const seatsLeft = event.availableSeats - registeredCount;

                        return (
                            <div
                                key={event.id}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-semibold text-indigo-600">
                                        {event.category}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                                        {event.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                        {event.description}
                                    </p>

                                    <div className="space-y-2 mb-4">
                                        <div className="flex items-center text-gray-700 text-sm">
                                            <Calendar className="w-4 h-4 mr-2 text-indigo-600" />
                                            {event.date}
                                        </div>
                                        <div className="flex items-center text-gray-700 text-sm">
                                            <Clock className="w-4 h-4 mr-2 text-indigo-600" />
                                            {event.time}
                                        </div>
                                        <div className="flex items-center text-gray-700 text-sm">
                                            <MapPin className="w-4 h-4 mr-2 text-indigo-600" />
                                            {event.location}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                        <div className="flex items-center text-sm">
                                            <Users className="w-4 h-4 mr-1 text-gray-500" />
                                            <span className="text-gray-600">
                                                {seatsLeft} seats left
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => setSelectedEvent(event)}
                                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                                        >
                                            Register
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Registration Modal */}
            {selectedEvent && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl max-w-md w-full p-8 relative animate-scale-in">
                        <button
                            onClick={() => {
                                setSelectedEvent(null);
                                setFormData({ name: '', phone: '' });
                                setErrors({});
                            }}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {showSuccess ? (
                            <div className="text-center py-8">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Check className="w-8 h-8 text-green-600" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                    Registration Successful!
                                </h3>
                                <p className="text-gray-600">
                                    You're all set for {selectedEvent.title}
                                </p>
                            </div>
                        ) : (
                            <>
                                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                    Register for Event
                                </h3>
                                <p className="text-gray-600 mb-6">{selectedEvent.title}</p>

                                <form onSubmit={handleRegister} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className={`w-full px-4 py-3 border ${errors.name ? 'border-red-500' : 'border-gray-300'
                                                } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all`}
                                            placeholder="Enter your full name"
                                        />
                                        {errors.name && (
                                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            className={`w-full px-4 py-3 border ${errors.phone ? 'border-red-500' : 'border-gray-300'
                                                } rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all`}
                                            placeholder="Enter your phone number"
                                        />
                                        {errors.phone && (
                                            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition-colors duration-200 mt-6"
                                    >
                                        Complete Registration
                                    </button>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}

            <style jsx>{`
        @keyframes scale-in {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
        </div>
    );
}