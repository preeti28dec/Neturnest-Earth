import { motion } from 'motion/react';
import { User, Calendar, Leaf, Droplet, Wind, Award } from 'lucide-react';
import { TreeCard } from '../components/TreeCard';
import { Button } from '../components/Button';
import { userProfile, treeEntries } from '../data/mockData';

export function Profile() {
  const userTrees = treeEntries.filter(entry => entry.contributorName === userProfile.name);

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-gradient-to-b from-secondary/30 to-transparent py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="bg-card rounded-2xl shadow-lg border border-border overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-r from-primary to-primary/80 p-8 text-primary-foreground">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="w-24 h-24 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <User className="w-12 h-12" />
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h1 className="text-3xl font-bold mb-2">{userProfile.name}</h1>
                  <p className="text-primary-foreground/80">{userProfile.email}</p>
                  <div className="flex items-center gap-2 mt-2 justify-center sm:justify-start">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">Joined {userProfile.joinedDate}</span>
                  </div>
                </div>
                <Button variant="secondary" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Edit Profile
                </Button>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-6 bg-secondary/20 rounded-xl">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Leaf className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-1">{userProfile.totalTrees}</div>
                  <div className="text-sm text-muted-foreground">Trees Planted</div>
                </div>
                <div className="text-center p-6 bg-secondary/20 rounded-xl">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Wind className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-1">{userProfile.impactStats.co2Offset}</div>
                  <div className="text-sm text-muted-foreground">kg CO₂ Offset</div>
                </div>
                <div className="text-center p-6 bg-secondary/20 rounded-xl">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Droplet className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-1">{userProfile.impactStats.waterSaved}</div>
                  <div className="text-sm text-muted-foreground">Liters Saved</div>
                </div>
                <div className="text-center p-6 bg-secondary/20 rounded-xl">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-1">{userProfile.impactStats.biodiversityScore}</div>
                  <div className="text-sm text-muted-foreground">Biodiversity Score</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-2">Your Impact Timeline</h2>
            <p className="text-muted-foreground mb-8">Every tree you've planted, in one place</p>

            <div className="space-y-8">
              {['April 2026', 'March 2026', 'February 2026', 'January 2026'].map((month, monthIndex) => {
                const monthTrees = userTrees.filter(tree => tree.date.includes(month));

                if (monthTrees.length === 0) return null;

                return (
                  <motion.div
                    key={month}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: monthIndex * 0.1, duration: 0.5 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-3 h-3 bg-primary rounded-full" />
                      <h3 className="text-lg font-semibold text-foreground">{month}</h3>
                      <div className="flex-1 h-px bg-border" />
                      <span className="text-sm text-muted-foreground">{monthTrees.length} tree{monthTrees.length !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ml-6">
                      {monthTrees.map((entry) => (
                        <TreeCard key={entry.id} entry={entry} />
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Keep Growing Your Impact
            </h2>
            <p className="text-muted-foreground mb-8">
              Your contribution is making a real difference. Plant more trees to expand your environmental legacy.
            </p>
            <Button size="lg">Plant Another Tree</Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
