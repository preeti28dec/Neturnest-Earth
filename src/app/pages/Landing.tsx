import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Sprout, Camera, FileCheck, TrendingUp, Users, Building2, Heart, Globe } from 'lucide-react';
import { Button } from '../components/Button';
import { StepCard } from '../components/StepCard';
import { TreeCard } from '../components/TreeCard';
import { EditorialHero } from '../components/EditorialHero';
import { treeEntries } from '../data/mockData';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export function Landing() {
  const steps = [
    { icon: Sprout, title: 'Choose Your Tree', description: 'Select from native species that thrive in your chosen location' },
    { icon: Camera, title: 'Plant & Capture', description: 'Plant your tree and document the moment with a photo' },
    { icon: FileCheck, title: 'Sign the Ledger', description: 'Your contribution is permanently recorded in our digital ledger' },
    { icon: TrendingUp, title: 'Track Your Impact', description: 'Watch your environmental footprint grow over time' }
  ];

  return (
    <div className="min-h-screen">
      <EditorialHero />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F1E8]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-['Playfair_Display'] text-[#1A1A1A] mb-4">How It Works</h2>
            <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto font-['Inter']">
              Four simple steps to make a lasting environmental impact
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <StepCard
                  number={index + 1}
                  title={step.title}
                  description={step.description}
                  icon={step.icon}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#EAE6DC]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-['Playfair_Display'] text-[#1A1A1A] mb-4">Why It Matters</h2>
            <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto font-['Inter']">
              Every tree creates ripples of positive change
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              className="bg-[#F5F1E8] p-8 rounded-2xl shadow-sm border border-[#D4CFC3]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="w-14 h-14 bg-[#3A7D44]/10 rounded-xl flex items-center justify-center mb-4">
                <Globe className="w-7 h-7 text-[#3A7D44]" />
              </div>
              <h3 className="text-xl font-['Playfair_Display'] mb-3 text-[#1A1A1A]">Climate Action</h3>
              <p className="text-[#6B6B6B] font-['Inter']">
                Each tree absorbs approximately 20kg of CO₂ per year, directly combating climate change and improving air quality.
              </p>
            </motion.div>
            <motion.div
              className="bg-[#F5F1E8] p-8 rounded-2xl shadow-sm border border-[#D4CFC3]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <div className="w-14 h-14 bg-[#3A7D44]/10 rounded-xl flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-[#3A7D44]" />
              </div>
              <h3 className="text-xl font-['Playfair_Display'] mb-3 text-[#1A1A1A]">Biodiversity</h3>
              <p className="text-[#6B6B6B] font-['Inter']">
                Trees provide habitat for countless species, supporting ecosystem health and preserving natural diversity.
              </p>
            </motion.div>
            <motion.div
              className="bg-[#F5F1E8] p-8 rounded-2xl shadow-sm border border-[#D4CFC3]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <div className="w-14 h-14 bg-[#3A7D44]/10 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-7 h-7 text-[#3A7D44]" />
              </div>
              <h3 className="text-xl font-['Playfair_Display'] mb-3 text-[#1A1A1A]">Community Impact</h3>
              <p className="text-[#6B6B6B] font-['Inter']">
                Your contribution becomes part of a global movement, inspiring others and creating lasting positive change.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F1E8]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-['Playfair_Display'] text-[#1A1A1A] mb-4">Recent Contributions</h2>
            <p className="text-lg text-[#6B6B6B] max-w-2xl mx-auto font-['Inter']">
              See what others are planting around the world
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {treeEntries.slice(0, 8).map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
              >
                <TreeCard entry={entry} />
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/ledger">
              <Button variant="outline" size="lg">View Full Ledger</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#EAE6DC]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-['Playfair_Display'] text-[#1A1A1A] mb-4">For Individuals</h2>
              <p className="text-lg text-[#6B6B6B] mb-6 font-['Inter']">
                Create your personal legacy of environmental impact. Track your contributions, see your cumulative effect, and inspire others to join the movement.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#3A7D44] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[#6B6B6B] font-['Inter']">Personal impact dashboard</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#3A7D44] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[#6B6B6B] font-['Inter']">Permanent digital certificate</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#3A7D44] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[#6B6B6B] font-['Inter']">Shareable impact stories</span>
                </li>
              </ul>
              <Button size="lg" className="bg-[#3A7D44] hover:bg-[#2d6235]">Get Started</Button>
            </motion.div>
            <motion.div
              className="relative h-96 rounded-2xl overflow-hidden shadow-xl"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80"
                alt="Person planting a tree"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F1E8]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="relative h-96 rounded-2xl overflow-hidden shadow-xl order-2 lg:order-1"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80"
                alt="Organization planting trees"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              className="order-1 lg:order-2"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-8 h-8 text-[#3A7D44]" />
                <h2 className="text-3xl sm:text-4xl font-['Playfair_Display'] text-[#1A1A1A]">For Organizations</h2>
              </div>
              <p className="text-lg text-[#6B6B6B] mb-6 font-['Inter']">
                Demonstrate corporate responsibility with transparent, verifiable environmental action. Perfect for ESG initiatives and team building.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#3A7D44] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[#6B6B6B] font-['Inter']">Bulk planting programs</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#3A7D44] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[#6B6B6B] font-['Inter']">Branded impact reports</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#3A7D44] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[#6B6B6B] font-['Inter']">Employee engagement tools</span>
                </li>
              </ul>
              <Link to="/partners">
                <Button size="lg" className="bg-[#3A7D44] hover:bg-[#2d6235]">Learn More</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#3A7D44] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-['Playfair_Display'] mb-4">Our Vision</h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto font-['Inter']">
              We believe in creating a world where every positive environmental action is recognized, recorded, and remembered. Where accountability meets impact, and where your legacy grows greener with time.
            </p>
            <p className="text-xl font-['Playfair_Display'] italic">
              Plant a tree. Capture it. Sign it into a ledger that does not forget.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F5F1E8]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-['Playfair_Display'] text-[#1A1A1A] mb-6">Ready to Make Your Mark?</h2>
            <p className="text-lg text-[#6B6B6B] mb-8 font-['Inter']">
              Join thousands of people around the world creating a greener, more sustainable future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[#3A7D44] hover:bg-[#2d6235]">Start Planting Today</Button>
              <Link to="/ledger">
                <Button variant="outline" size="lg" className="border-2 border-[#3A7D44] text-[#3A7D44] hover:bg-[#3A7D44] hover:text-white">Explore the Ledger</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
