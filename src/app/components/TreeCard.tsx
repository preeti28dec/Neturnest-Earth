import { MapPin, Calendar, User } from 'lucide-react';
import { TreeEntry } from '../data/mockData';

interface TreeCardProps {
  entry: TreeEntry;
}

export function TreeCard({ entry }: TreeCardProps) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={entry.imageUrl}
          alt={`${entry.treeType} planted by ${entry.contributorName}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-lg text-foreground mb-3">{entry.treeType}</h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="w-4 h-4 text-primary" />
            <span>{entry.contributorName}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{entry.location}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{entry.date}</span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Ledger ID</span>
            <span className="text-xs font-mono text-foreground">#{entry.id.padStart(6, '0')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
