import { Building2, Heart, Leaf, Shield, Book, Lightbulb } from 'lucide-react'

export default function Tracks() {
  return (
    <div className="bg-[#121212] min-h-screen text-white">

      {/* Track Section */}
      <div className="px-4 py-6">
        <h1 className="text-[#52ca84] font-extrabold tracking-tight text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-center">
          TRACKS
        </h1>

        <div className="mt-8 flex justify-center flex-wrap gap-6 sm:gap-8 md:gap-10 lg:gap-12">

          {/* Card 1 - Smart Cities */}
          <div className="w-60 h-80 sm:w-72 sm:h-80 md:w-80 md:h-85 lg:w-85 lg:h-90 bg-white/5 border border-white/30 rounded-2xl backdrop-blur-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
            <Building2 className="text-sky-300 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mb-4" />
            <p className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
              Smart Cities & Sustainable Urban Tech
            </p>
          </div>

          {/* Card 2 - AI Health */}
          <div className="w-60 h-80 sm:w-72 sm:h-80 md:w-80 md:h-85 lg:w-85 lg:h-90 bg-white/5 border border-white/30 rounded-2xl backdrop-blur-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
            <Heart className="text-[#e13a2b] w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mb-4" />
            <p className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
              AI-Powered Health & Well-Being Solutions
            </p>
          </div>

          {/* Card 3 - Clean Energy */}
          <div className="w-60 h-80 sm:w-72 sm:h-80 md:w-80 md:h-85 lg:w-85 lg:h-90 bg-white/5 border border-white/30 rounded-2xl backdrop-blur-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
            <Leaf className="text-[#48dd86] w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mb-4" />
            <p className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
              Clean Energy, Climate Action & GreenTech
            </p>
          </div>

          {/* Card 4 - Cyber Security */}
          <div className="w-60 h-80 sm:w-72 sm:h-80 md:w-80 md:h-85 lg:w-85 lg:h-90 bg-white/5 border border-white/30 rounded-2xl backdrop-blur-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
            <Shield className="text-[#202bc5] w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mb-4" />
            <p className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
              Next Gen Cyber Threat Detection and Response 
            </p>
          </div>

          {/* Card 5 - Education */}
          <div className="w-60 h-80 sm:w-72 sm:h-80 md:w-80 md:h-85 lg:w-85 lg:h-90 bg-white/5 border border-white/30 rounded-2xl backdrop-blur-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
            <Book className="text-[#ea59e5] w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mb-4" />
            <p className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
              Inclusive Education & Digital Equality
            </p>
          </div>

          {/* Card 6 - innovation */}
          <div className="w-60 h-80 sm:w-72 sm:h-80 md:w-80 md:h-85 lg:w-85 lg:h-90 bg-white/5 border border-white/30 rounded-2xl backdrop-blur-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center shadow-lg cursor-pointer hover:scale-105 transition-transform duration-300">
            <Lightbulb className="text-[#5ce1c0] w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 mb-4" />
            <p className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-tight">
             Open innovation
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}