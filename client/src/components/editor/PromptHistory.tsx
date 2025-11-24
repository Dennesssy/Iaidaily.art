import { savedPrompts } from '@/lib/editorData';
import { Star, Copy, Trash2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface PromptHistoryProps {
  onSelectPrompt: (prompt: string) => void;
  onSelectModel: (modelId: string) => void;
}

export function PromptHistory({ onSelectPrompt, onSelectModel }: PromptHistoryProps) {
  const [filter, setFilter] = useState<'all' | 'text-to-image' | 'image-to-image' | 'favorites'>('all');
  const [favorites, setFavorites] = useState(new Set(savedPrompts.filter(p => p.favorite).map(p => p.id)));

  const filteredPrompts = savedPrompts.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'favorites') return favorites.has(p.id);
    return p.type === filter;
  });

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days}d ago`;
  };

  const toggleFavorite = (id: number) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">
          Saved Prompts
        </h3>
        <span className="text-xs text-muted-foreground">{filteredPrompts.length} prompts</span>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {[
          { id: 'all', label: 'All' },
          { id: 'text-to-image', label: 'T2I' },
          { id: 'image-to-image', label: 'I2I' },
          { id: 'favorites', label: '⭐ Favorites' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
              filter === tab.id
                ? 'bg-primary text-white border-primary'
                : 'bg-card border-border text-muted-foreground hover:border-primary/50'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Prompts List */}
      <div className="space-y-2 max-h-96 overflow-y-auto no-scrollbar">
        {filteredPrompts.length === 0 ? (
          <div className="flex items-center justify-center py-8 text-muted-foreground">
            <p className="text-sm">No prompts found</p>
          </div>
        ) : (
          filteredPrompts.map((prompt) => (
            <div
              key={prompt.id}
              className="p-3 rounded-lg bg-card border border-border hover:border-primary/30 transition-all group cursor-pointer"
              onClick={() => {
                onSelectPrompt(prompt.prompt);
                onSelectModel(prompt.model);
              }}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm group-hover:text-primary transition-colors">{prompt.name}</h4>
                  <p className="text-xs text-muted-foreground">{prompt.model}</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(prompt.id); }}
                  className="p-1 rounded hover:bg-secondary transition-colors"
                >
                  <Star className={cn('size-4', favorites.has(prompt.id) ? 'fill-yellow-500 text-yellow-500' : 'text-muted-foreground')} />
                </button>
              </div>

              <p className="text-xs text-muted-foreground line-clamp-2 mb-2 group-hover:text-foreground/80 transition-colors">
                {prompt.prompt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {prompt.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => { e.stopPropagation(); alert('Copied to clipboard!'); }}
                    className="p-1 hover:bg-secondary rounded transition-colors"
                  >
                    <Copy className="size-3 text-muted-foreground hover:text-foreground" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); alert('Prompt deleted'); }}
                    className="p-1 hover:bg-secondary rounded transition-colors"
                  >
                    <Trash2 className="size-3 text-muted-foreground hover:text-red-500" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                <Clock className="size-3" />
                <span>{formatDate(prompt.createdAt)}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
