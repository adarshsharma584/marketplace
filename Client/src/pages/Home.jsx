import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const dispatch = useDispatch();
    const { items: products, loading } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    return (
        <div>
            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-indigo-600 rounded-3xl p-12 mb-12 text-white relative overflow-hidden"
            >
                <div className="relative z-10 max-w-2xl">
                    <h1 className="text-5xl font-extrabold mb-4 leading-tight">Elevate Your Shopping <br /><span className="text-indigo-200 text-6xl">Experience.</span></h1>
                    <p className="text-lg text-indigo-100 mb-8 max-w-lg opacity-90">Discover a curated marketplace where quality meets craftsmanship. From unique artisanal goods to your favorite global brands.</p>
                    <Link to="/collections" className="bg-white text-indigo-600 px-8 py-4 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all transform active:scale-95 inline-block">Shop Collections</Link>
                </div>
                <div className="absolute top-0 right-0 w-1/3 h-full bg-indigo-500 rounded-l-full opacity-20 transform translate-x-12 translate-y-12"></div>
            </motion.section>

            {/* Products Grid */}
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-slate-800">Featured Products</h2>
                <Link to="/collections" className="text-indigo-600 font-bold hover:underline">View All</Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[1, 2, 3, 4].map(i => <div key={i} className="h-[350px] bg-white rounded-2xl animate-pulse shadow-sm border border-slate-100"></div>)}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <AnimatePresence>
                        {products.slice(0, 8).map((product, index) => (
                            <ProductCard key={product._id} product={product} index={index} />
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

export default Home;
