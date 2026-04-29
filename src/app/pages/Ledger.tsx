import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, MapPin } from 'lucide-react';
import { TreeCard } from '../components/TreeCard';
import { treeEntries } from '../data/mockData';

export function Ledger() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');

  const locations = ['all', ...new Set(treeEntries.map(entry => entry.location.split(',')[1]?.trim() || entry.location))];

  const filteredEntries = treeEntries.filter(entry => {
    const matchesSearch = entry.contributorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.treeType.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesLocation = selectedLocation === 'all' || entry.location.includes(selectedLocation);

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="min-h-screen pt-16">
      <section className="bg-gradient-to-b from-secondary/30 to-transparent py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              The Ledger
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A permanent, transparent record of every tree planted through NaturNest Earth
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-1">{treeEntries.length}</div>
              <div className="text-sm text-muted-foreground">Total Entries</div>
            </div>
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-1">{new Set(treeEntries.map(e => e.location)).size}</div>
              <div className="text-sm text-muted-foreground">Locations</div>
            </div>
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border text-center">
              <div className="text-3xl font-bold text-primary mb-1">{new Set(treeEntries.map(e => e.treeType)).size}</div>
              <div className="text-sm text-muted-foreground">Tree Species</div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-8 space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by contributor, location, or tree type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div className="relative sm:w-64">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
                >
                  {locations.map(location => (
                    <option key={location} value={location}>
                      {location === 'all' ? 'All Locations' : location}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              Showing {filteredEntries.length} of {treeEntries.length} entries
            </div>
          </motion.div>

          {filteredEntries.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredEntries.map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                >
                  <TreeCard entry={entry} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No entries found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Map View Coming Soon
          </h2>
          <p className="text-muted-foreground mb-8">
            We're building an interactive map to visualize the global impact of our community. Stay tuned!
          </p>
          <div className="bg-card rounded-2xl p-12 border border-border">
            <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">Interactive world map in development</p>
          </div>
        </div>
      </section>
    </div>
  );
}
