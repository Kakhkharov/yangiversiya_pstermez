import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { newsData, formatNewsDate } from '../data/newsData';

const ArticleImageSlider = ({ images, title }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const slideImages = (images && images.length > 0) ? images : [];

    useEffect(() => {
        if (!slideImages || slideImages.length <= 1 || isHovered) return;
        const timer = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % slideImages.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [slideImages, isHovered]);

    if (!slideImages || slideImages.length === 0) return null;

    const nextSlide = (e) => {
        e?.preventDefault();
        setCurrentIndex(prev => (prev + 1) % slideImages.length);
    };

    const prevSlide = (e) => {
        e?.preventDefault();
        setCurrentIndex(prev => (prev - 1 + slideImages.length) % slideImages.length);
    };

    return (
        <div 
            className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg group bg-slate-900 shrink-0"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Sliding Track (Right-to-Left Slide Animation) */}
            <div 
                className="flex w-full h-full transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)`, height: '100%' }}
            >
                {slideImages.map((img, idx) => (
                    <div key={idx} className="w-full h-full shrink-0 relative" style={{ minWidth: '100%', height: '100%' }}>
                        <img
                            src={img}
                            className="w-full h-full object-cover block"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            alt={`${title} - Rasm ${idx + 1}`}
                        />
                    </div>
                ))}
            </div>

            {/* Manual Switch Controls (Arrows & Dots) */}
            {slideImages.length > 1 && (
                <>
                    {/* Left Chevron Button */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/60 text-white backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-slate-900/80 hover:scale-110 z-20 cursor-pointer shadow-md"
                        aria-label="Oldingi rasm"
                    >
                        <span className="material-symbols-outlined text-xl">chevron_left</span>
                    </button>

                    {/* Right Chevron Button */}
                    <button
                        onClick={nextSlide}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/60 text-white backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-slate-900/80 hover:scale-110 z-20 cursor-pointer shadow-md"
                        aria-label="Keyingi rasm"
                    >
                        <span className="material-symbols-outlined text-xl">chevron_right</span>
                    </button>

                    {/* Sleek, Creative & Compact Slide Navigator Dots */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20 bg-slate-900/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15 shadow-sm">
                        {slideImages.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`transition-all duration-300 cursor-pointer ${
                                    idx === currentIndex 
                                        ? 'w-4 h-1.5 bg-[#0088cc] rounded-full shadow-[0_0_8px_rgba(0,136,204,0.7)]' 
                                        : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/80 rounded-full'
                                }`}
                                aria-label={`Rasm ${idx + 1}`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default function Article() {
    const { id } = useParams();
    const article = newsData.find(item => item.id === parseInt(id)) || newsData[0];
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    const imagesToDisplay = article.images && article.images.length > 0 
        ? article.images 
        : [article.image];

    return (
        <main className="pt-[160px] pb-12 max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-start gap-8">
                {/* Main Article Content */}
                <div className="flex-1 space-y-6 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100">
                    
                    {/* Header Group: Compact Breadcrumbs + Title + Meta */}
                    <div className="space-y-3">
                        <nav className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                            <Link to="/" className="hover:text-[#0088cc] transition-colors">Asosiy</Link>
                            <span className="material-symbols-outlined text-[13px]">chevron_right</span>
                            <Link to="/news" className="hover:text-[#0088cc] transition-colors">Yangiliklar</Link>
                            <span className="material-symbols-outlined text-[13px]">chevron_right</span>
                            <span className="text-[#0088cc]">{article.category}</span>
                        </nav>

                        <h1 className="text-lg md:text-2xl font-extrabold text-slate-900 leading-snug tracking-tight">
                            {article.title}
                        </h1>

                        <div className="flex items-center gap-5 pt-2 pb-2.5 border-y border-slate-100 text-xs text-slate-500 font-bold uppercase tracking-wider">
                            <div className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[#0088cc] text-[16px]">calendar_today</span>
                                {formatNewsDate(article)}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[#0088cc] text-[16px]">visibility</span>
                                {Math.floor(Math.random() * 500) + 100} marta ko'rildi
                            </div>
                        </div>
                    </div>

                    {/* Auto-sliding + Manual Switchable Image Slider */}
                    <ArticleImageSlider images={imagesToDisplay} title={article.title} />

                    <div
                        className="prose prose-lg max-w-none text-slate-700 leading-relaxed space-y-4"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                    />

                    <div className="pt-4 border-t border-slate-100 mt-6">
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">ULASHISH:</span>
                            <div className="relative flex items-center gap-3">
                                <button 
                                    onClick={handleShare}
                                    className="w-10 h-10 rounded-full bg-[#0088cc] text-white flex items-center justify-center hover:bg-[#0077b5] hover:scale-105 active:scale-95 transition-all shadow-sm cursor-pointer"
                                    title="Havolani nusxalash"
                                >
                                    <span className="material-symbols-outlined text-[20px]">share</span>
                                </button>

                                {copied && (
                                    <span className="px-3 py-1 bg-emerald-600 text-white text-[12px] font-bold rounded-lg shadow-md animate-fade-in flex items-center gap-1">
                                        <span className="material-symbols-outlined text-[16px]">check_circle</span>
                                        Havola nusxalandi!
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="hidden lg:block shrink-0">
                    <Sidebar />
                </div>
            </div>
        </main>
    );
}
