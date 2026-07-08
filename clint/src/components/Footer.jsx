import React from "react";
import { FaArrowRight } from "react-icons/fa";
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b pb-12">
                {/* Logo & About */}
                <div>
                    <h2 className="text-3xl font-bold mb-4">QuickStay</h2>

                    <p className="text-gray-500 text-sm leading-6 mb-6">
                        Discover the world's most extraordinary places to stay,
                        from boutique hotels to luxury villas and private islands.
                    </p>

                    <div className="flex gap-4 text-gray-500">
                        <FaInstagram className="cursor-pointer hover:text-black" />
                        <FaTwitter className="cursor-pointer hover:text-black" />
                        <FaFacebookF className="cursor-pointer hover:text-black" />
                        <FaLinkedinIn className="cursor-pointer hover:text-black" />
                    </div>
                </div>

                {/* Company */}
                <div>
                    <h3 className="font-semibold mb-4 uppercase text-sm tracking-wider">
                        Company
                    </h3>

                    <ul className="space-y-3 text-gray-500">
                        <li>About</li>
                        <li>Careers</li>
                        <li>Press</li>
                        <li>Blog</li>
                        <li>Partners</li>
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h3 className="font-semibold mb-4 uppercase text-sm tracking-wider">
                        Support
                    </h3>

                    <ul className="space-y-3 text-gray-500">
                        <li>Help Center</li>
                        <li>Safety Information</li>
                        <li>Cancellation Options</li>
                        <li>Contact Us</li>
                        <li>Accessibility</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="font-semibold mb-4 uppercase text-sm tracking-wider">
                        Stay Updated
                    </h3>

                    <p className="text-gray-500 text-sm mb-4">
                        Subscribe to our newsletter for travel inspiration and special offers.
                    </p>

                    <div className="flex border rounded-lg overflow-hidden">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="flex-1 px-4 py-3 outline-none"
                        />

                        <button className="bg-black text-white w-12 h-12 flex items-center justify-center rounded-r-lg">
                            <FaArrowRight size={14} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="flex flex-col md:flex-row justify-between items-center pt-6  text-sm text-gray-500">
                <p>© 2025 QuickStay. All rights reserved.</p>

                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#">Privacy</a>
                    <a href="#">Terms</a>
                    <a href="#">Sitemap</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;