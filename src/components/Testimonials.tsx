import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="bg-white py-32 px-6 rounded-t-[3rem] -mt-10 relative z-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 tracking-tight text-black">
          Trusted by fast-growing brands.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
          
          {/* Card 1 */}
          <div className="md:col-span-2 bg-gray-50 rounded-3xl p-8 relative overflow-hidden border border-gray-100 group hover:shadow-xl transition-shadow">
            <div className="absolute top-4 right-4 z-10">
               {/* Purple Squiggle Doodle */}
               <svg width="60" height="20" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 10C8 2 12 18 20 10C28 2 32 18 40 10C48 2 52 18 58 10" stroke="#A06CD5" strokeWidth="3" strokeLinecap="round"/>
               </svg>
            </div>
            <div className="flex flex-col md:flex-row gap-6 items-start">
               <img src="https://picsum.photos/id/64/150/150" alt="User" className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md" />
               <div>
                  <p className="text-xl font-medium text-gray-800 italic mb-4">"Our organic traffic tripled in 6 months. Elevate didn't just give us keywords; they gave us a revenue engine."</p>
                  <p className="font-bold text-black">Elena Rodriguez</p>
                  <p className="text-gray-500 text-sm">CMO, TechStart Inc.</p>
               </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#050505] rounded-3xl p-8 text-white relative overflow-hidden group hover:shadow-xl transition-shadow">
            {/* Yellow Star Doodle */}
            <div className="absolute bottom-[-10px] right-[-10px] opacity-20 group-hover:opacity-40 transition-opacity">
                <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M50 0L61 35H98L68 57L79 91L50 70L21 91L32 57L2 35H39L50 0Z" fill="#FACC15"/>
                </svg>
            </div>
             <p className="text-lg font-medium mb-6">"Technical SEO was a nightmare for us until Elevate stepped in. Now we pass Core Web Vitals with flying colors."</p>
             <div className="flex items-center gap-3">
                 <img src="https://picsum.photos/id/91/100/100" alt="User" className="w-10 h-10 rounded-full border-2 border-gray-700" />
                 <div>
                    <p className="font-bold text-sm">Marcus Chen</p>
                    <p className="text-gray-400 text-xs">Founder, ShopCo</p>
                 </div>
             </div>
          </div>

          {/* Card 3 (Tall) */}
          <div className="bg-blue-50 rounded-3xl p-8 row-span-2 flex flex-col justify-between border border-blue-100 group hover:shadow-xl transition-shadow">
             <div className="mb-6 relative">
                 {/* Green Flower Doodle */}
                 <div className="absolute -top-4 -left-2 z-0">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20" cy="20" r="8" fill="#4ADE80"/>
                        <circle cx="20" cy="6" r="6" fill="#4ADE80" fillOpacity="0.5"/>
                        <circle cx="34" cy="20" r="6" fill="#4ADE80" fillOpacity="0.5"/>
                        <circle cx="20" cy="34" r="6" fill="#4ADE80" fillOpacity="0.5"/>
                        <circle cx="6" cy="20" r="6" fill="#4ADE80" fillOpacity="0.5"/>
                    </svg>
                 </div>
                 <img src="https://picsum.photos/id/129/300/400" alt="User" className="w-full h-48 object-cover rounded-2xl mb-6 relative z-10 shadow-sm" />
                 <p className="text-lg font-medium text-gray-800">"The content strategy they developed helped us rank for our most competitive terms. Truly impressive work."</p>
             </div>
             <div>
                <p className="font-bold text-black">Sarah Johnson</p>
                <p className="text-gray-500 text-sm">VP Marketing, SaaS Global</p>
             </div>
          </div>

           {/* Card 4 */}
           <div className="md:col-span-2 bg-purple-50 rounded-3xl p-8 border border-purple-100 group hover:shadow-xl transition-shadow flex items-center gap-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl shadow-sm">🚀</div>
                <div>
                    <p className="text-xl font-medium text-gray-900 mb-2">"They treat your business like their own. The transparency in reporting is unmatched in the agency world."</p>
                    <p className="font-bold text-black text-sm">- James Wilson, E-commerce Director</p>
                </div>
           </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;