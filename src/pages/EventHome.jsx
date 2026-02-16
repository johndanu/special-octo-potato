import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const eventsData = [
    {
        id: 1,
        title: "React Beginners Workshop",
        date: "March 5, 2026",
        location: "Colombo Tech Hub",
        description: "Learn React basics with hands-on exercises.",
    },
    {
        id: 2,
        title: "UI/UX Design Masterclass",
        date: "March 10, 2026",
        location: "Online Zoom Event",
        description: "Design modern and clean UI with real examples.",
    },
    {
        id: 3,
        title: "Startup Pitch Night",
        date: "March 18, 2026",
        location: "Lizris Office",
        description: "Pitch your startup idea and get feedback.",
    },
    {
        id: 4,
        title: "Python Bootcamp",
        date: "March 25, 2026",
        location: "Trendsed Institute",
        description: "From basics to small projects in Python.",
    },
];

export default function EventHomePage() {
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [registrations, setRegistrations] = useState({});

    useEffect(() => {
        const stored = localStorage.getItem("event_registrations");
        if (stored) setRegistrations(JSON.parse(stored));
    }, []);

    const handleRegister = () => {
        if (!name || !phone) return alert("Please fill all fields");

        const updated = {
            ...registrations,
            [selectedEvent.id]: [
                ...(registrations[selectedEvent.id] || []),
                { name, phone },
            ],
        };

        localStorage.setItem("event_registrations", JSON.stringify(updated));
        setRegistrations(updated);
        setName("");
        setPhone("");
        setSelectedEvent(null);
        alert("Registered successfully ✅");
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold text-center mb-2">🎉 Upcoming Events</h1>
                <p className="text-center text-gray-600 mb-10">
                    Register easily with your name & phone number
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {eventsData.map((event) => (
                        <Card key={event.id} className="rounded-2xl shadow-lg">
                            <CardContent className="p-6">
                                <h2 className="text-xl font-semibold mb-2">{event.title}</h2>
                                <p className="text-gray-500">📅 {event.date}</p>
                                <p className="text-gray-500 mb-2">📍 {event.location}</p>
                                <p className="text-gray-700 mb-4">{event.description}</p>

                                <Button
                                    className="w-full"
                                    onClick={() => setSelectedEvent(event)}
                                >
                                    Register
                                </Button>

                                {registrations[event.id] && (
                                    <p className="text-sm text-green-600 mt-2">
                                        {registrations[event.id].length} people registered
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
                    <DialogContent className="rounded-2xl">
                        <DialogHeader>
                            <DialogTitle>
                                Register for {selectedEvent?.title}
                            </DialogTitle>
                        </DialogHeader>

                        <div className="space-y-4 mt-4">
                            <input
                                className="w-full border p-3 rounded-xl"
                                placeholder="Your Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            <input
                                className="w-full border p-3 rounded-xl"
                                placeholder="Phone Number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                            <Button className="w-full" onClick={handleRegister}>
                                Confirm Registration
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}
