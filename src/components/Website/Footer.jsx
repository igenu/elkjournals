import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import Image from "../../assets/images/cc1.png";

const Footer = () => {
    return (
        <>

        <div className=" bg-gray-100">
        <div className="mx-auto px-4 max-w-6xl py-6">
        <div className="flex justify-between items-center text-center bg-teal-500 p-6 rounded-lg">
            <img src={Image} alt="CC License" className="h-10 grayscale invert brightness-0" />
            <p className="text-[14px] text-white max-w-3xl leading-relaxed">
                All journal articles are published under the terms of the <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="text-white underline hover:text-[#12b48b]">Creative Commons Attribution 4.0 International License</a>
            </p>
        </div>
        </div>
        </div>
        <footer className="bg-[#2c4a6e] text-white pt-12 pb-6 ">
            <div className=" mx-auto px-4 max-w-6xl">
                
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-10">
                    
                    
                    <div className="flex flex-col">
                        <h3 className="text-xl font-bold mb-5 pb-2 border-b border-white/20">
                            About ELK Journals
                        </h3>
                        <p className="text-gray-300 text-[14px] leading-relaxed mb-6">
                            ELK Asia Pacific Journals is a double-blind peer-reviewed, open-access academic 
                            publishing house. We are dedicated to the dissemination of high-quality research 
                            across various disciplines.
                        </p>
                        {/* <div className="flex gap-3">
                            <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#12b48b] transition-all"><FaFacebookF size={14}/></a>
                            <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#12b48b] transition-all"><FaTwitter size={14}/></a>
                            <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#12b48b] transition-all"><FaLinkedinIn size={14}/></a>
                        </div> */}
                    </div>

                    
                    <div className="flex flex-col">
                        <h3 className="text-xl font-bold mb-5 pb-2 border-b border-white/20">
                            Quick Links
                        </h3>
                        <ul className="space-y-3 text-[14px] text-gray-300">
                            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link to="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/scholarships" className="hover:text-white transition-colors">Scholarship</Link></li>
                            <li><Link to="/sitemap" className="hover:text-white transition-colors">Sitemap</Link></li>
                            <li><Link to="/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    
                    <div className="flex flex-col">
                        <h3 className="text-xl font-bold mb-5 pb-2 border-b border-white/20">
                            For Authors
                        </h3>
                        <ul className="space-y-3 text-[14px] text-gray-300">
                            <li><Link to="/browse-journals" className="hover:text-white transition-colors">Browse Journals</Link></li>
                            <li><a href="docs/copyrights.pdf" target="_blank" className="hover:text-white transition-colors">Author Guidelines</a></li>
                            <li><a href="/view-call-for-papers" className="hover:text-white transition-colors">Call for Papers</a></li>
                            <li><a href="/resources" className="hover:text-white transition-colors">Resources</a></li>
                            <li><Link to="/article-processing-charges" className="hover:text-white transition-colors">Article Processing Charges</Link></li>
                        </ul>
                    </div>

                    
                    <div className="flex flex-col">
                        <h3 className="text-xl font-bold mb-5 pb-2 border-b border-white/20">
                            Contact Us
                        </h3>
                        <ul className="space-y-4 text-[14px] text-gray-300">
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="mt-1 text-[#12b48b] shrink-0" />
                                <span>ELK Asia Pacific Journals, New Delhi, India</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhoneAlt className="text-[#12b48b] shrink-0" />
                                <span>+91-11-12345678</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaEnvelope className="text-[#12b48b] shrink-0" />
                                <a href="mailto:editor@elkjournals.com" className="hover:text-white">editor@elkjournals.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                
                

                
                <div className="border-t border-white/10 pt-6 flex justify-between items-center gap-2 text-[13px] text-gray-400">
                    <div className="flex flex-wrap justify-center gap-x-4">
                        <span>© 2026 ELK Asia Pacific Journals. All Rights Reserved.</span>
                        <span className="hidden md:inline">|</span>
                        <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
                        <span className="hidden md:inline">|</span>
                        <Link to="/terms-and-conditions" className="hover:text-white">Terms and Conditions</Link>
                    </div>
                    <p>Website Designed by: <a href="https://www.360websitedesign.in/" target="_blank" rel="noopener noreferrer" className="text-gray-200 font-semibold hover:text-[#12b48b]">360WebsiteDesign</a></p>
                </div>
            </div>
        </footer>
        </>
    );
};

export default Footer;