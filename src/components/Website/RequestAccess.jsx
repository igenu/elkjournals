import { Link } from 'react-router-dom';
import { FaExchangeAlt, FaListUl, FaChevronRight } from "react-icons/fa";

export default function RequestAccess() {
    return (
        <section className="py-12 bg-gray-50 overflow-hidden">
            <div className="max-w-6xl mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    
                    <div className="text-center mb-12 relative">
                        <h2 className="text-xl md:text-xl text-[#12b48b] leading-tight">
                            Reputed Open Access Journals by{" "}
                            <span className="block md:inline text-[#204066] font-bold mt-2 md:mt-0">
                                ELK Asia Pacific Journals
                            </span>
                        </h2>
                        {/* <div className="mt-6 flex justify-center items-center gap-4">
                            <span className="h-[1px] w-12 bg-[#12b48b]/30"></span>
                            <span className="h-2 w-2 rounded-full bg-[#12b48b]"></span>
                            <span className="h-[1px] w-12 bg-[#12b48b]/30"></span>
                        </div> */}
                    </div>

                    
                    <div className="grid md:grid-cols-2 gap-8 mt-12">
                        
                        <Link
                            to="/authors-guidelines"
                            className="group relative bg-white p-5 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden"
                        >
                            
                            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <FaExchangeAlt size={50} />
                            </div>
                            
                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-[#12b48b]/10 rounded-lg flex items-center justify-center mb-6 text-[#12b48b] group-hover:bg-[#12b48b] group-hover:text-white transition-colors duration-300">
                                    <FaExchangeAlt className="text-xl" />
                                </div>
                                <h3 className="text-[16px] font-bold text-[#204066] mb-3">Author's Guidelines</h3>
                                {/* <p className="text-gray-500 text-[14px] mb-6 leading-relaxed">
                                    Detailed instructions for manuscript preparation, formatting, and submission standards.
                                </p> */}
                                <span className="inline-flex items-center text-[13px] font-bold text-[#12b48b] gap-2">
                                    VIEW GUIDELINES <FaChevronRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
                                </span>
                            </div>
                        </Link>

                        
                        <Link
                            to="/peer-review-process"
                            className="group relative bg-[#204066] p-5 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                        >
                            
                            <div className="absolute top-0 right-0 p-4 opacity-10 text-white">
                                <FaListUl size={50} />
                            </div>

                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-6 text-white group-hover:bg-[#12b48b] transition-colors duration-300">
                                    <FaListUl className="text-xl" />
                                </div>
                                <h3 className="text-[16px] font-bold text-white mb-3">Peer Review Process</h3>
                                {/* <p className="text-blue-100/70 text-[14px] mb-6 leading-relaxed">
                                    Understand our rigorous double-blind peer review system ensuring high-quality research.
                                </p> */}
                                <span className="inline-flex items-center text-[13px] font-bold text-[#12b48b] gap-2">
                                    LEARN MORE <FaChevronRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
                                </span>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}