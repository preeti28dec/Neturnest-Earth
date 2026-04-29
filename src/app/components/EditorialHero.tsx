import { motion } from "motion/react";
import { Link } from "react-router";
import { Button } from "./Button";

export function EditorialHero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1600&q=80"
          alt="Tree background"
          className="w-full h-full object-cover scale-105"
        />
      </div>

      {/* Bottom White Fade (MAIN FIX) */}

      {/* Bottom Fade + Blur */}
      <div
        className="absolute bottom-0 left-0 w-full   bg-gradient-to-t from-white  to-transparent 
        backdrop-blur-md [mask-image:linear-gradient(to_top,black,transparent)]"
      ></div>
      {/* Optional soft dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 min-h-[90vh] flex items-center justify-center">
        <motion.div
          className="text-center max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl lg:text-7xl leading-tight text-white mb-6">
            Plant a Tree. Leave a Mark That Lasts.
          </h1>

          <p className="text-lg sm:text-xl text-white max-w-2xl mx-auto mb-10 font-['Inter']">
            A living, permanent record of a good thing you did.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-[#2F6F3E] hover:bg-[#255a32] border-2 border-white text-white px-8 py-4 text-lg rounded-xl shadow-md">
              Start Planting
            </Button>

            <Link to="/ledger">
              <Button className="border-2 border-white text-[#2F6F3E] hover:bg-[#2F6F3E] hover:text-white px-8 py-4 text-lg rounded-xl">
                View Ledger
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}