import { useEffect, useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const ViewBookingsModal = ({ eventId, onClose }) => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await api.get(`/bookings/event/${eventId}`);
                setBookings(res.data);
            } catch (err) {
                console.error(err);
                toast.error('Failed to fetch bookings');
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, [eventId]);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">Event Bookings</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">&times;</button>
                </div>

                {loading ? (
                    <p className="text-center text-gray-500">Loading bookings...</p>
                ) : bookings.length === 0 ? (
                    <p className="text-center text-gray-500">No bookings yet.</p>
                ) : (
                    <ul className="space-y-3">
                        {bookings.map((booking) => (
                            <li key={booking._id} className="p-3 bg-gray-50 rounded border flex justify-between items-center">
                                <div>
                                    <p className="font-medium text-gray-800">{booking.userId.username}</p>
                                    <p className="text-sm text-gray-500">{booking.userId.email}</p>
                                </div>
                                <span className="text-xs text-gray-400">
                                    {new Date(booking.bookingDate).toLocaleDateString()}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}

                <div className="mt-6 flex justify-end">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ViewBookingsModal;
