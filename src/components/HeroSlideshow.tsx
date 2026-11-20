const HeroSlideshow = () => {
  return (
    <>
    
    <div className="w-full flex flex-col items-center justify-center bg-white overflow-hidden sm:h-[680px] sm:pb-8">
      
      <div className="w-full h-[380px] relative flex justify-center items-end py-4">
      <div className="w-full">
       
        {/* Video background */}
        <video autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/videos/cajun-gypsy.mp4"
        />

       <div className="bg-white/40 absolute inset-0 z-40 object-contain w-full h-full"/>
        <img
         src="/logos/cajun-gypsy-sign.png" alt="Cajun Gypsy logo"
         width={300} height={300}
         className="z-40 absolute left-18 top-9 block object-contain max-w-full max-h-full"/>
         </div>
         <div className="flex flex-col w-full 
         sm:w-full justify-center items-center 
         -translate-x-26
         sm:translate-x-28
         gap-2 px-6 sm:px-0 relative z-60">
           <a href='/paintings'
             className="bg-white min-w-48 flex justify-center items-center  px-4 py-3 transition-colors hover:bg-neutral-100 text-black"
           >
             <h1 
             className="font-helvetica font-[100] text-black">
               SHOP NEW PAINTINGS
             </h1>
           </a>

            <a
            href='/pro-models'
             className="bg-white min-w-48 flex justify-center items-center  px-4 py-3 transition-colors hover:bg-neutral-100 text-black"
           >
             <h1 className="font-helvetica font-[100] text-black">
               SHOP PRO MODELS
             </h1>
           </a>
         </div>
       </div>
    </div>

   </>
  );
};

export default HeroSlideshow;