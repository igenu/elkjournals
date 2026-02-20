import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { journalCategoryApi } from '../../services/api';

const Services = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await journalCategoryApi.getWithJournals();
                const data = Array.isArray(response.data) ? response.data : response;

                const flattenedServices = [];
                if (Array.isArray(data)) {
                    data.forEach(category => {
                        if (category.journals && category.journals.length > 0) {
                            category.journals.forEach(journal => {
                                flattenedServices.push({
                                    id: journal.id,
                                    link: `/journals/${category.route}`,
                                    issnPrint: journal.print_issn || 'N/A',
                                    issnOnline: journal.e_issn || 'N/A',
                                    title: journal.title
                                });
                            });
                        }
                    });
                }
                setServices(flattenedServices);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching services:", err);
                setError("Failed to load journals. Please try again later.");
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    if (loading) {
        return (
            <div className="bg-gray-50 py-12">
                <div className="max-w-6xl mx-auto px-4 text-center">
                    <div className="animate-pulse flex flex-col items-center">
                        <div className="h-4 w-32 bg-gray-200 rounded mb-4"></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-8">
                            {[1, 2, 3, 4, 5, 6].map(i => (
                                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-white py-12">
                <div className="max-w-6xl mx-auto px-4 text-center text-red-600 font-medium">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <section className="bg-white py-12 border-t-2 border-b-2">
            <div className="max-w-6xl mx-auto px-4">
                
                
                <div className="text-center mb-12">
                    <h2 className="text-xl md:text-xl  text-[#204066] relative inline-block">
                        <span className="font-bold text-[#12b48b]">Our </span> Academic Journals
                        {/* <div class="mt-6 flex justify-center items-center gap-4"><span class="h-[1px] w-12 bg-[#12b48b]/30"></span><span class="h-2 w-2 rounded-full bg-[#12b48b]"></span><span class="h-[1px] w-12 bg-[#12b48b]/30"></span></div> */}
                    </h2>
                    {/* <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                        Peer-reviewed research across multiple disciplines
                    </p> */}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services?.length > 0 ? (
                        services.map((service, index) => (
                            <Link
                                to={service.link}
                                key={service.id || index}
                                className="group bg-gray-800 border border-gray-200 rounded-lg flex flex-col sm:flex-row items-stretch overflow-hidden hover:shadow-xl hover:border-[#12b48b]/30 transition-all duration-300 transform hover:-translate-y-1"
                            >
                                
                                <div className=" sm:w-[120px] p-4 flex flex-col justify-center border-b sm:border-b-0 sm:border-r border-gray-200 shrink-0 ">
                                    <div className="mb-3">
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">ISSN Print</p>
                                        <p className="text-[12px] text-[#12b48b] font-mono font-bold">{service.issnPrint}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">ISSN Online</p>
                                        <p className="text-[12px] text-[#12b48b] font-mono font-bold">{service.issnOnline}</p>
                                    </div>
                                </div>

                                
                                <div className="p-5 flex items-center grow">
                                    <h5 className="text-[#fff] text-[14px]  group-hover:text-[#12b48b] transition-colors duration-300">
                                        {service.title}
                                    </h5>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="col-span-full py-12 text-center text-gray-400">
                            No journals found in the current collection.
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Services;