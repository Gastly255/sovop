import { useState } from "react";
import Header from "../components/Header";
import {
    FaFacebook as Facebook,
    FaInstagram as Instagram,
    FaLinkedin as Linkedin,
    FaYoutube as Youtube,
} from "react-icons/fa";
import gallery1 from "../assets/gallery1.png";
import gallery2 from "../assets/gallery2.png";
import gallery3 from "../assets/gallery3.png";
import gallery4 from "../assets/gallery4.png";
import gallery5 from "../assets/gallery5.png";
import gallery6 from "../assets/gallery6.png";

const images = [gallery1, gallery2, gallery3, gallery4, gallery5, gallery6];

export default function Gallery() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [visibleCount, setVisibleCount] = useState(6);

    const visibleImages = images.slice(0, visibleCount);

    return (
        
        <div className="bg-[#f8f9fc] text-[#071B3A]">
            <Header />
            <section className="px-5 py-12 sm:px-6 sm:py-16 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <p className="uppercase tracking-[0.3em] text-[#F4B400] font-semibold text-sm">
                            Gallery
                        </p>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4">
                            Moments from our vibrant school life
                        </h1>
                        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto leading-8">
                            Explore the joy, creativity, and learning that happen every day at Sovop International School.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {visibleImages.map((image, index) => (
                            <div
                                key={`${image}-${index}`}
                                className="overflow-hidden rounded-2xl shadow-md bg-white"
                            >
                                <img
                                    src={image}
                                    alt={`Gallery ${index + 1}`}
                                    onClick={() => setSelectedImage(image)}
                                    className="h-60 sm:h-72 lg:h-80 w-full object-cover cursor-pointer hover:scale-105 transition duration-300"
                                />
                            </div>
                        ))}
                    </div>

                    {visibleCount < images.length && (
                        <div className="flex justify-center mt-10">
                            <button
                                onClick={() => setVisibleCount((prev) => Math.min(prev + 3, images.length))}
                                className="bg-[#F4B400] hover:bg-[#E2A300] text-[#071B3A] px-8 py-4 rounded-lg font-semibold transition"
                            >
                                Load More
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {selectedImage && (
                <div
                    onClick={() => setSelectedImage(null)}
                    className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 sm:p-8"
                >
                    <img
                        src={selectedImage}
                        alt="Selected gallery"
                        className="max-w-full max-h-[90vh] rounded-xl sm:rounded-2xl shadow-2xl object-contain"
                    />
                </div>
            )}

            <section className="py-16 sm:py-20 lg:py-24 bg-[#071B3A]">
                <div className="max-w-5xl mx-auto text-center px-6">
                    <p className="uppercase tracking-widest text-[#F4B400] font-semibold">
                        Join Our Community
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4">
                        Become part of the Sovop family
                    </h2>
                    <p className="text-gray-300 mt-8 text-lg leading-8 max-w-3xl mx-auto">
                        At Sovop International School, we are committed to providing quality education in a safe, caring, and inspiring environment.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-6 mt-12">
                        <button className="bg-[#F4B400] text-[#071B3A] hover:bg-[#E2A300] px-8 py-4 rounded-lg font-semibold transition">
                            Apply for Admission
                        </button>
                        <button className="border border-white text-white hover:bg-white hover:text-[#071B3A] px-8 py-4 rounded-lg font-semibold transition">
                            Contact Us
                        </button>
                    </div>
                </div>
            </section>

            <footer className="bg-[#071B3A] text-white pt-14 sm:pt-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold">SOVOP</h2>
                            <p className="text-[#F4B400] uppercase tracking-wider mt-2">International School</p>
                            <p className="mt-6 text-gray-300 leading-8">
                                Sovop International School is committed to nurturing confident, responsible, and academically excellent learners.
                            </p>
                            <div className="flex gap-4 mt-8">
                                <a
                                    href="https://www.facebook.com/ojoneshaibu2015"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Open our Facebook page in a new tab"
                                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F4B400] hover:text-[#071B3A] transition flex items-center justify-center"
                                >
                                    <Facebook size={18} />
                                </a>
                                <a
                                    href="https://www.instagram.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Open our Instagram page in a new tab"
                                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F4B400] hover:text-[#071B3A] transition flex items-center justify-center"
                                >
                                    <Instagram size={18} />
                                </a>
                                <a
                                    href="https://www.youtube.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Open our YouTube page in a new tab"
                                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F4B400] hover:text-[#071B3A] transition flex items-center justify-center"
                                >
                                    <Youtube size={18} />
                                </a>
                                <a
                                    href="https://www.linkedin.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Open our LinkedIn page in a new tab"
                                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F4B400] hover:text-[#071B3A] transition flex items-center justify-center"
                                >
                                    <Linkedin size={18} />
                                </a>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold mb-8">Quick Links</h3>
                            <ul className="space-y-4 text-gray-300">
                                <li><a href="/" className="hover:text-[#F4B400] transition">Home</a></li>
                                <li><a href="/admissions" className="hover:text-[#F4B400] transition">Admissions</a></li>
                                <li><a href="/gallery" className="hover:text-[#F4B400] transition">Gallery</a></li>
                                <li><a href="/news" className="hover:text-[#F4B400] transition">News</a></li>
                                <li><a href="/#contact" className="hover:text-[#F4B400] transition">Contact</a></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold mb-8">Contact Us</h3>
                            <div className="space-y-5 text-gray-300 leading-7">
                                <p>📍 Plot XX, Abuja, Nigeria</p>
                                <p>📞 +234 XXX XXX XXXX</p>
                                <p>✉️ info@sovopinternationalschool.com</p>
                                <p>Monday – Friday <br /> 8:00 AM – 4:00 PM</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-semibold mb-8">Newsletter</h3>
                            <p className="text-gray-300 leading-8 mb-6">
                                Subscribe to receive updates about admissions, school events, and important announcements.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="min-w-0 w-full flex-1 px-4 py-4 rounded-lg sm:rounded-r-none text-black outline-none"
                                />
                                <button className="bg-[#F4B400] hover:bg-[#E2A300] text-[#071B3A] px-6 py-4 rounded-lg sm:rounded-l-none font-semibold transition">
                                    Join
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-white/10 mt-16 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400">
                            © {new Date().getFullYear()} Sovop International School. All Rights Reserved.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-gray-400">
                            <a href="#" className="hover:text-[#F4B400] transition">Privacy Policy</a>
                            <a href="#" className="hover:text-[#F4B400] transition">Terms & Conditions</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
