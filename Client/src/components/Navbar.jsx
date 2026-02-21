import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';

const Navbar = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { cartItems } = useSelector((state) => state.cart);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
                    <motion.div
                        whileHover={{ rotate: 10 }}
                        className="bg-indigo-600 text-white p-1 rounded"
                    >
                        MC
                    </motion.div>
                    <span>Marketplace</span>
                </Link>

                <div className="flex items-center gap-6">
                    <Link to="/" className="hover:text-indigo-600 font-medium transition-colors">Products</Link>
                    <Link to="/cart" className="relative hover:text-indigo-600 transition-colors">
                        <ShoppingCart size={22} />
                        {cartItems.length > 0 && (
                            <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                {cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0)}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-4">
                            {user.role === 'vendor' && (
                                <Link to="/vendor/dashboard" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
                                    <LayoutDashboard size={20} />
                                    <span className="hidden md:inline">Dashboard</span>
                                </Link>
                            )}
                            {user.role === 'admin' && (
                                <Link to="/admin" className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
                                    <ShieldCheck size={20} />
                                    <span className="hidden md:inline">Admin</span>
                                </Link>
                            )}
                            <button onClick={handleLogout} className="flex items-center gap-1 text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all">
                                <LogOut size={20} />
                                <span className="hidden md:inline">Logout</span>
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors">Login</Link>
                            <Link to="/register" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-shadow shadow-md">Get Started</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
