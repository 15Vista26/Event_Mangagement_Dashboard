import { useState } from 'react';
import api from '../utils/api';
import toast from 'react-hot-toast';

const CreateEventModal = ({ onClose, onEventCreated }) => {
    const [formData, setFormData] = useState({
        title: '', description: '', date: '', location: '', totalSeats: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/events', formData);
            toast.success('Event created!');
            onEventCreated(res.data);
        } catch (err) {
            toast.error('Failed to create event');
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4">Create Event</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" placeholder="Title" required className="w-full p-2 border rounded"
                        value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                    <textarea placeholder="Description" required className="w-full p-2 border rounded"
                        value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
                    <input type="date" required className="w-full p-2 border rounded"
                        value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                    <input type="text" placeholder="Location" required className="w-full p-2 border rounded"
                        value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} />
                    <input type="number" placeholder="Total Seats" required className="w-full p-2 border rounded"
                        value={formData.totalSeats} onChange={e => setFormData({ ...formData, totalSeats: e.target.value })} />

                    <div className="flex gap-2 justify-end">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Create</button>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default CreateEventModal;
