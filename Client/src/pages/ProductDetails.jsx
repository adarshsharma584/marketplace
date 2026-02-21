import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, RefreshCw, Star } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { product, loading } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProductById(id));
    }, [dispatch, id]);

    const handleAddToCart = () => {
        dispatch(addToCart({ ...product, quantity: 1 }));
        navigate('/cart');
    };

    if (loading) return <div className="h-[60vh] flex items-center justify-center text-slate-400">Loading Product...</div>;
    if (!product) return <div className="h-[60vh] flex items-center justify-center text-red-500 font-bold underline">Product Not Found</div>;

    return (
        <div className="max-w-6xl mx-auto py-8">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-8 transition-colors font-bold">
                <ArrowLeft size={20} /> Back to Catalog
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="aspect-square bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100 p-8 flex items-center justify-center">
                    <img src={product.imageUrl || 'https://via.placeholder.com/600'} alt={product.name} className="max-w-full max-h-full object-contain hover:scale-105 transition-transform duration-700" />
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col justify-center">
                    <div className="mb-6">
                        <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest">{product.category}</span>
                        <h1 className="text-4xl font-extrabold text-slate-900 mt-4 mb-2">{product.name}</h1>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="flex text-amber-400"><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} /></div>
                            <span className="text-slate-400 text-sm font-medium">(128 reviews)</span>
                        </div>
                    </div>

                    <p className="text-slate-600 text-lg leading-relaxed mb-8">{product.description}</p>

                    <div className="bg-slate-50 p-6 rounded-2xl mb-8 border border-slate-100">
                        <div className="flex items-end gap-3 mb-6">
                            <span className="text-5xl font-black text-indigo-600">${product.price}</span>
                            <span className="text-slate-400 line-through text-xl opacity-60 mb-1">${(product.price * 1.2).toFixed(2)}</span>
                        </div>

                        <div className="flex gap-4">
                            <button onClick={handleAddToCart} className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all transform active:scale-95">
                                <ShoppingCart size={22} /> Add to Cart
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { icon: Truck, label: 'Free Delivery' },
                            { icon: ShieldCheck, label: 'Secure Payment' },
                            { icon: RefreshCw, label: '30-Day Returns' }
                        ].map((feat, i) => (
                            <div key={i} className="flex flex-col items-center p-4 rounded-xl border border-slate-100 bg-white">
                                <feat.icon size={24} className="text-indigo-600 mb-2" />
                                <span className="text-[10px] font-black uppercase tracking-tighter text-slate-500 whitespace-nowrap">{feat.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-slate-100 flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold">VS</div>
                        <div>
                            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Sold By</p>
                            <p className="font-bold text-slate-800">{product.vendorId?.storeName || 'Verified Store'}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductDetails;
