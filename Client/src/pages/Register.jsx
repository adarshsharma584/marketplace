import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, UserPlus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../redux/slices/authSlice';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'buyer' });
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user, loading, error } = useSelector((state) => state.auth);

    useEffect(() => {
        if (user) navigate('/');
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch(register(formData));
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100"
            >
                <h2 className="text-3xl font-bold text-center mb-6 text-indigo-600">Create Account</h2>
                {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <User className="absolute left-3 top-3 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 text-slate-400" size={20} />
                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-slate-400" size={20} />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex gap-4">
                        <label className={`flex-1 flex flex-col items-center p-3 rounded-xl border-2 transition-all cursor-pointer ${formData.role === 'buyer' ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 opacity-60'}`}>
                            <input
                                type="radio"
                                name="role"
                                value="buyer"
                                className="hidden"
                                checked={formData.role === 'buyer'}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            />
                            <span className="font-bold">Buyer</span>
                            <span className="text-[10px] text-center">Shop and Checkout</span>
                        </label>
                        <label className={`flex-1 flex flex-col items-center p-3 rounded-xl border-2 transition-all cursor-pointer ${formData.role === 'vendor' ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 opacity-60'}`}>
                            <input
                                type="radio"
                                name="role"
                                value="vendor"
                                className="hidden"
                                checked={formData.role === 'vendor'}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            />
                            <span className="font-bold">Vendor</span>
                            <span className="text-[10px] text-center">Sell Products</span>
                        </label>
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 flex items-center justify-center gap-2 transform active:scale-95 transition-all shadow-lg disabled:opacity-50"
                    >
                        {loading ? 'Creating account...' : <><UserPlus size={20} /> Register</>}
                    </button>
                </form>

                <p className="text-center mt-6 text-slate-600">
                    Already have an account? <Link to="/login" className="text-indigo-600 font-bold hover:underline">Login</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
