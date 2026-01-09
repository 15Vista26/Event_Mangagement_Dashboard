import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="p-4 bg-white shadow-md flex justify-between items-center">
            <Link to="/" className="text-xl font-bold text-gray-800">EventDash</Link>
            <div className="flex gap-4 items-center">
                {user ? (
                    <>
                        <span className="text-gray-600">Welcome, {user.username}</span>
                        <button onClick={handleLogout} className="flex items-center gap-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                            <LogOut size={16} /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="text-gray-600 hover:text-blue-500">Login</Link>
                        <Link to="/register" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};
export default Navbar;
