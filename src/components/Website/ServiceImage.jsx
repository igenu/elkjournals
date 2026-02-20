import React from 'react';
import Image1 from "../../assets/images/image1.png";
import Image2 from "../../assets/images/image2.png";
import Image3 from "../../assets/images/image3.png";
import Image4 from "../../assets/images/image4.jpg";
import Image5 from "../../assets/images/image5.png";
import Image6 from "../../assets/images/image6.png";
import Image7 from "../../assets/images/image7.png";
import Image8 from "../../assets/images/image8.png";
import Image9 from "../../assets/images/image9.jpg";
import Image10 from "../../assets/images/image10.jpg";
import Image13 from "../../assets/images/image13.jpg";
import Image14 from "../../assets/images/image14.png";
import Image15 from "../../assets/images/image15.png";
import Image16 from "../../assets/images/image16.png";
import Image17 from "../../assets/images/image17.png";
import Image18 from "../../assets/images/image18.png";
import Image19 from "../../assets/images/image19.png";

const imageData = [
    { src: Image1, title: "Infobase Index" },
    { src: Image2, title: "BASE" },
    { src: Image3, title: "Publons" },
    { src: Image4, title: "Scilit" },
    { src: Image5, title: "EuroPub" },
    { src: Image6, title: "JournalGuide" },
    { src: Image7, title: "Research Gate" },
    { src: Image8, title: "CiteFactor" },
    { src: Image9, title: "Directory of Research Journals Indexing" },
    { src: Image10, title: "sherpa" },
    { src: Image13, title: "ORCID" },
    { src: Image14, title: "CrossRef Metadata Search" },
    { src: Image15, title: "Research Bible - ResearchBib" },
    { src: Image16, title: "Indian Science" },
    { src: Image17, title: "ROAD - Directory of Open Access Scholarly Resources" },
    { src: Image18, title: "CrossRef" },
    { src: Image19, title: "Index Copernicus International" },
];

const ServiceImage = () => {
    return (
        <section className="py-12 bg-gray-50 border-t border-b">
            <div className=" mx-auto px-4 max-w-6xl">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-xl md:text-xl  text-[#204066] relative inline-block">
                        <span className="font-bold text-[#12b48b]">Index</span> & Citations
                        {/* <div class="mt-6 flex justify-center items-center gap-4"><span class="h-[1px] w-12 bg-[#12b48b]/30"></span><span class="h-2 w-2 rounded-full bg-[#12b48b]"></span><span class="h-[1px] w-12 bg-[#12b48b]/30"></span></div> */}
                    </h2>
                    {/* <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                        Our journals are indexed and abstracted in world-renowned academic databases, ensuring maximum visibility and impact for your research.
                    </p> */}
                </div>

                {/* Logo Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {imageData?.length > 0 && imageData.map((item, index) => (
                        <div 
                            key={index} 
                            className="group relative bg-white border border-gray-100 p-6 rounded-xl flex items-center justify-center h-32 shadow hover:shadow-lg hover:border-[#12b48b]/30 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <img
                                src={item.src}
                                alt={item.title}
                                title={item.title}
                                className="max-h-full max-w-full object-contain filter grayscale- group-hover:grayscale-0- transition-all duration-500 opacity-70 group-hover:opacity-100"
                            />
                            
                            {/* Tooltip on hover */}
                            {/* <div className="absolute -bottom-2 opacity-0 group-hover:opacity-100 group-hover:bottom-2 transition-all duration-300 pointer-events-none">
                                <span className="bg-[#204066] text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap uppercase tracking-wider">
                                    {item.title}
                                </span>
                            </div> */}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceImage;