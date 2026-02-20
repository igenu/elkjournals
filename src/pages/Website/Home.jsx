import React from "react";
import { Link } from "react-router-dom";
import { FaLongArrowAltRight } from "react-icons/fa";
import RequestAccess from "../../components/Website/RequestAccess";
import Services from "../../components/Website/Services";
import ServiceImage from "../../components/Website/ServiceImage";
import SEO from "../../components/SEO";
import { getSubmitManuscriptUrl } from "../../utils/navigationHelpers";

const Home = () => {
  return (
    <>
      <SEO
        title="Open Access Journals in India - ELK Asia Pacific Journals"
        description="ELK Asia Pacific Journals is Expanding Literary Knowledge Base through its reputed Open Access journal published in multiple research areas."
      />
      <section className="relative w-full border-t-2 border-white bg-[#e8e8e8] h-auto">
        <div className="max-w-5xl mx-auto px-4">
          <div className="w-full py-10 md:py-12 text-center relative z-10">
            <div className="text-[25px] font-bold text-[204066]  mb-5">
              Unpaid, Open Access Journals
              <a href="" style={{ display: "none" }}>
                The Last of Us 2
              </a>
            </div>
            <div class="flex flex-col sm:flex-row gap-4 pt-0 pb-0 justify-center">
                <Link
                  to="/authors-guidelines"
                  className="inline-flex items-center justify-center px-6 py-2 bg-[#2c4a6e] text-white font-medium rounded-lg shadow-lg hover:bg-[#1a365d] hover:-translate-y-0.5 transition-all duration-200"
                >
                    <svg
                  stroke="currentColor"
                  fill="currentColor"
                  stroke-width="0"
                  viewBox="0 0 576 512"
                  data-replit-metadata="client/src/components/Hero.tsx:31:16"
                  data-component-name="FaBookOpen"
                  class="mr-2"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M542.22 32.05c-54.8 3.11-163.72 14.43-230.96 55.59-4.64 2.84-7.27 7.89-7.27 13.17v363.87c0 11.55 12.63 18.85 23.28 13.49 69.18-34.82 169.23-44.32 218.7-46.92 16.89-.89 30.02-14.43 30.02-30.66V62.75c.01-17.71-15.35-31.74-33.77-30.7zM264.73 87.64C197.5 46.48 88.58 35.17 33.78 32.05 15.36 31.01 0 45.04 0 62.75V400.6c0 16.24 13.13 29.78 30.02 30.66 49.49 2.6 149.59 12.11 218.77 46.95 10.62 5.35 23.21-1.94 23.21-13.46V100.63c0-5.29-2.62-10.14-7.27-12.99z"></path>
                </svg>{" "}
                  Author's guidelines
                  
                </Link>
              
              <Link
                  to={getSubmitManuscriptUrl()}
                  className="inline-flex items-center justify-center px-6 py-2 bg-white text-[#2c4a6e] border border-[#2c4a6e] font-medium rounded-lg shadow-sm hover:bg-blue-50 hover:-translate-y-0.5 transition-all duration-200"
                >
                    <svg
                  stroke="currentColor"
                  fill="currentColor"
                  stroke-width="0"
                  viewBox="0 0 448 512"
                  data-replit-metadata="client/src/components/Hero.tsx:34:16"
                  data-component-name="FaUserGraduate"
                  class="mr-2"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M319.4 320.6L224 416l-95.4-95.4C57.1 323.7 0 382.2 0 454.4v9.6c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-9.6c0-72.2-57.1-130.7-128.6-133.8zM13.6 79.8l6.4 1.5v58.4c-7 4.2-12 11.5-12 20.3 0 8.4 4.6 15.4 11.1 19.7L3.5 242c-1.7 6.9 2.1 14 7.6 14h41.8c5.5 0 9.3-7.1 7.6-14l-15.6-62.3C51.4 175.4 56 168.4 56 160c0-8.8-5-16.1-12-20.3V87.1l66 15.9c-8.6 17.2-14 36.4-14 57 0 70.7 57.3 128 128 128s128-57.3 128-128c0-20.6-5.3-39.8-14-57l96.3-23.2c18.2-4.4 18.2-27.1 0-31.5l-190.4-46c-13-3.1-26.7-3.1-39.7 0L13.6 48.2c-18.1 4.4-18.1 27.2 0 31.6z"></path>
                </svg>{" "}
                  Submit Your Manuscript
                  
                </Link>
              
            </div>
            {/* <div class="pt-8 grid grid-cols-3 gap-16 border-t border-gray-200">
              <div className="px-3 py-5 bg-white rounded-lg">
                <div class="text-3xl font-bold text-[#2c4a6e]">25+</div>
                <div class="text-xs text-gray-500 uppercase mt-1">Journals</div>
              </div>
              <div className="px-3 py-5 bg-white rounded-lg">
                <div class="text-3xl font-bold text-[#2c4a6e]">12k+</div>
                <div class="text-xs text-gray-500 uppercase mt-1">
                  Published Papers
                </div>
              </div>
              <div className="px-3 py-5 bg-white rounded-lg">
                <div class="text-3xl font-bold text-[#2c4a6e]">6.8</div>
                <div class="text-xs text-gray-500 uppercase mt-1">
                  Impact Factor
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>
      <RequestAccess />
      <Services />

      

      <section className="relative py-12 overflow-hidden bg-blue-50">
            
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 -z-10 clip-path-slant hidden lg:block"></div>
            
            <div className="max-w-6xl mx-auto px-4 ">
                <div className="flex flex-col lg:flex-row gap-10 ">
                    
                    
                    <div className="w-full lg:w-1/4 bg-white p-8 rounded-lg shadow">
                        <div className="inline-block px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.2em] uppercase text-[#12b48b] bg-[#12b48b]/10 rounded">
                            Established Excellence
                        </div>
                        <h1 className="text-4xl md:text-2xl font-bold text-[#204066] leading-tight mb-6">
                            <span className="text-[#12b48b]">ELK</span> <br />
                            Asia Pacific Journals
                        </h1>
                        <div className="w-20 h-1.5 bg-[#12b48b] rounded-full"></div>
                    </div>

                    
                    <div className="w-full lg:w-3/4 space-y-6">
                        <div className="relative pt-3">
                            
                            <span className="absolute -top-10 -left-8 text-8xl text-gray-100 select-none">“</span>
                            
                            <p className="text-[16px] text-gray-700 leading-relaxed font-light relative z-10">
                                ELK Asia Pacific Journals, as international <span className="text-[#204066] font-semibold">Open Access</span> and 
                                <span className="text-[#204066] font-semibold"> Google Scholar indexed</span> journals, is a unit of ELK Education Consultants Pvt. Ltd (EECPL) — India's first education BPO.
                            </p>
                        </div>

                        <p className="text-gray-600">
                            With its gamut of offerings for the educational institutions and professional scholars, the company aims to be amongst the most value added companies for research support. The team, in its attempt to bring scientific open access journals for the academia, shares the vision of making EECPL the preferred choice of every Institute/University for various services. With a blend of expertise, experience, and consistency of services, we are poised to deliver excellent services to our clients by getting their research work published in SCI indexed journals.
                        </p>

                        
                        <div className=" border-t border-gray-100 flex items-center gap-4">
                            <div className="shrink-0 w-12 h-12 rounded-full border border-white bg-white flex items-center justify-center text-gray-400 italic">
                                cc
                            </div>
                            <p className="text-sm text-gray-500 italic">
                                All journal articles are published under the terms of the 
                                <a 
                                    href="https://creativecommons.org/licenses/by/4.0/" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="ml-1 text-[#12b48b] font-medium hover:underline"
                                >
                                    Creative Commons Attribution 4.0 International License
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            
            <style dangerouslySetInnerHTML={{ __html: `
                .clip-path-slant {
                    clip-path: polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%);
                }
            `}} />
        </section>

      <ServiceImage />
    </>
  );
};

export default Home;
