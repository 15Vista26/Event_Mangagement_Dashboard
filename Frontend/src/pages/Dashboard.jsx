import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { io } from 'socket.io-client';
import CreateEventModal from '../components/CreateEventModal';
import ViewBookingsModal from '../components/ViewBookingsModal';
import toast from 'react-hot-toast';

const Dashboard = () => {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [myBookings, setMyBookings] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedEventId, setSelectedEventId] = useState(null);
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        fetchEvents();
        if (user.role === 'user') {
            fetchMyBookings();
        }
        // Use frontend origin logic if needed, but hardcoding backend for dev
        const newSocket = io('http://localhost:5000');
        setSocket(newSocket);

        newSocket.on('updateSeats', ({ eventId, availableSeats }) => {
            setEvents(prev => prev.map(evt =>
                evt._id === eventId ? { ...evt, availableSeats } : evt
            ));
        });

        return () => newSocket.close();
    }, [user.role]);

    const fetchEvents = async () => {
        try {
            const res = await api.get('/events');
            setEvents(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchMyBookings = async () => {
        try {
            const res = await api.get('/bookings/my-bookings');
            setMyBookings(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleRegister = async (eventId) => {
        try {
            await api.post(`/events/${eventId}/register`);
            toast.success('Booked successfully!');
            fetchEvents(); // Refresh seats
            fetchMyBookings(); // Refresh my bookings
        } catch (err) {
            toast.error(err.response?.data?.message || 'Booking failed');
        }
    };

    const isBooked = (eventId) => {
        return myBookings.some(booking => booking.eventId._id === eventId || booking.eventId === eventId);
    };

    return (
        <div className="container mx-auto p-4">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                {user.role === 'organizer' && (
                    <button
                        onClick={() => setShowModal(true)}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                    >
                        Create Event
                    </button>
                )}
            </div>

            {user.role === 'user' && myBookings.length > 0 && (
                <div className="mb-8 p-4 bg-blue-50 border-l-4 border-blue-500 rounded shadow-sm">
                    <h2 className="text-xl font-bold text-blue-800 mb-2">Your Upcoming Bookings</h2>
                    <div className="flex gap-4 overflow-x-auto pb-2">
                        {myBookings.map(booking => (
                            <div key={booking._id} className="min-w-[250px] bg-white p-3 rounded border border-blue-100 shadow-sm">
                                <h4 className="font-bold text-gray-800">{booking.eventId.title}</h4>
                                <p className="text-sm text-gray-600">📅 {new Date(booking.eventId.date).toLocaleDateString()}</p>
                                <p className="text-sm text-gray-600">📍 {booking.eventId.location}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map(event => (
                    <div key={event._id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-100">
                        <h3 className="text-xl font-bold mb-2 text-gray-800">{event.title}</h3>
                        <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
                        <div className="text-sm text-gray-500 space-y-2 mb-4">
                            <p className="flex items-center gap-2">📅 {new Date(event.date).toLocaleDateString()}</p>
                            <p className="flex items-center gap-2">📍 {event.location}</p>
                            <p className={`font-semibold ${event.availableSeats > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                Seats: {event.availableSeats} / {event.totalSeats}
                            </p>
                        </div>
                        {user.role === 'user' && (
                            <button
                                onClick={() => handleRegister(event._id)}
                                disabled={event.availableSeats === 0 || isBooked(event._id) || new Date(event.date) < new Date()}
                                className={`w-full py-2 rounded font-medium transition ${isBooked(event._id)
                                    ? 'bg-gray-400 text-white cursor-not-allowed'
                                    : new Date(event.date) < new Date()
                                        ? 'bg-red-400 text-white cursor-not-allowed'
                                        : event.availableSeats > 0
                                            ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-md'
                                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                    }`}
                            >
                                {isBooked(event._id) ? 'Already Booked' : new Date(event.date) < new Date() ? 'Event Expired' : event.availableSeats > 0 ? 'Book Now' : 'Sold Out'}
                            </button>
                        )}
                        {user.role === 'organizer' && user.id === event.createdBy && (
                            <button
                                onClick={() => setSelectedEventId(event._id)}
                                className="w-full py-2 bg-indigo-50 text-indigo-600 rounded font-medium hover:bg-indigo-100 transition mt-2 border border-indigo-200"
                            >
                                View Bookings
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {events.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    No events found. {user.role === 'organizer' && 'Create one!'}
                </div>
            )}

            {showModal && (
                <CreateEventModal
                    onClose={() => setShowModal(false)}
                    onEventCreated={(newEvent) => {
                        setEvents([...events, newEvent]);
                        setShowModal(false);
                    }}
                />
            )}

            {selectedEventId && (
                <ViewBookingsModal
                    eventId={selectedEventId}
                    onClose={() => setSelectedEventId(null)}
                />
            )}
        </div>
    );
};
export default Dashboard;
