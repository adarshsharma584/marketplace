import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, CreditCard, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateCartQuantity } from '../redux/slices/cartSlice';

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cartItems } = useSelector((state) => state.cart);

    const handleUpdateQuantity = (id, quantity) => {
        dispatch(updateCartQuantity({ id, quantity }));
    };

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className="max-w-4xl mx-auto py-8">
            <h1 className="text-4xl font-extrabold text-slate-800 mb-10 flex items-center gap-3">
                <ShoppingBag size={32} className="text-indigo-600" /> Your Shopping Bag
            </h1>

            {cartItems.length === 0 ? (
                <div className="bg-white p-12 rounded-3xl border border-slate-100 shadow-sm text-center flex flex-col items-center">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6">
                        <ShoppingBag size={40} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Cart is empty</h2>
                    <p className="text-slate-500 mb-8">Looks like you haven't added anything yet.</p>
                    <button onClick={() => navigate('/')} className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:shadow-xl transition-all">Start Shopping</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-4">
                        <AnimatePresence>
                            {cartItems.map(item => (
                                <motion.div
                                    key={item._id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-6"
                                >
                                    <div className="w-24 h-24 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0">
                                        <img src={item.imageUrl || 'https://via.placeholder.com/100'} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-lg text-slate-800 truncate">{item.name}</h3>
                                        <p className="text-indigo-600 font-extrabold">${item.price}</p>
                                        <div className="flex items-center gap-4 mt-3">
                                            <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                                                <button onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)} className="p-1 hover:bg-slate-50 border-r border-slate-200 transition-colors"><Minus size={16} /></button>
                                                <span className="px-4 py-1 text-sm font-black">{item.quantity}</span>
                                                <button onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)} className="p-1 hover:bg-slate-50 border-l border-slate-200 transition-colors"><Plus size={16} /></button>
                                            </div>
                                            <button onClick={() => handleRemove(item._id)} className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={20} /></button>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm sticky top-24">
                            <h2 className="text-xl font-bold text-slate-800 mb-6">Order Summary</h2>
                            <div className="space-y-4 text-sm font-medium mb-8">
                                <div className="flex justify-between text-slate-500"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
                                <div className="flex justify-between text-slate-500"><span>Shipping</span><span className="text-green-500 font-bold uppercase tracking-tighter">Free</span></div>
                                <div className="h-px bg-slate-100 my-4"></div>
                                <div className="flex justify-between text-lg font-black text-slate-900"><span>Total</span><span>${total.toFixed(2)}</span></div>
                            </div>
                            <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-indigo-700 hover:shadow-2xl shadow-indigo-100 transition-all transform active:scale-95 group">
                                <CreditCard size={20} /> Checkout <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <p className="text-[10px] text-center text-slate-400 mt-4 uppercase tracking-widest font-black">Powered by Secure Checkout</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
