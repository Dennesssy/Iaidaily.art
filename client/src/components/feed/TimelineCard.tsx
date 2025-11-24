import { Heart, MessageCircle, Share2, Bookmark, Play, Calendar, Newspaper } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface TimelineCardProps {
  item: any;
  onLike?: () => void;
}

export function TimelineCard({ item, onLike }: TimelineCardProps) {
  const [liked, setLiked] = useState(false);

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const handleLike = () => {
    setLiked(!liked);
    onLike?.();
  };

  if (item.type === 'post') {
    return (
      <div className="tactile-card p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={item.user.avatar} alt={item.user.name} className="w-10 h-10 rounded-full object-cover" />
            <div>
              <p className="font-semibold text-sm">{item.user.name}</p>
              <p className="text-xs text-muted-foreground">{item.user.handle}</p>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">{formatTime(item.timestamp)}</span>
        </div>

        {/* Media */}
        <div className="relative rounded-xl overflow-hidden bg-muted aspect-video md:aspect-auto md:h-96">
          <img src={item.content} alt="Content" className="w-full h-full object-cover" />
          {item.isVideo && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/40 transition-colors">
              <Play className="size-12 text-white fill-white" />
            </div>
          )}
        </div>

        {/* Caption */}
        <div>
          <p className="text-sm text-foreground mb-2">{item.caption}</p>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag: string) => (
              <span key={tag} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full cursor-pointer hover:bg-primary/20 transition-colors">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground border-t border-border/50 pt-3">
          <span>{item.likes} likes</span>
          <span>{item.comments} comments</span>
          <span>{item.shares} shares</span>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <button
            onClick={handleLike}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary/50 transition-colors group"
          >
            <Heart className={cn('size-5', liked ? 'fill-red-500 text-red-500' : 'text-muted-foreground group-hover:text-red-500')} />
            <span className="text-sm text-muted-foreground group-hover:text-foreground">{liked ? 'Liked' : 'Like'}</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary/50 transition-colors group">
            <MessageCircle className="size-5 text-muted-foreground group-hover:text-foreground" />
            <span className="text-sm text-muted-foreground group-hover:text-foreground">Comment</span>
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary/50 transition-colors group">
            <Share2 className="size-5 text-muted-foreground group-hover:text-foreground" />
            <span className="text-sm text-muted-foreground group-hover:text-foreground">Share</span>
          </button>
        </div>
      </div>
    );
  }

  if (item.type === 'news') {
    return (
      <div className="tactile-card p-4 space-y-3">
        <div className="flex gap-3">
          <img src={item.image} alt={item.headline} className="w-32 h-24 rounded-lg object-cover flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Newspaper className="size-4 text-primary" />
              <span className="text-xs font-semibold text-muted-foreground">{item.source}</span>
              <span className="text-xs text-muted-foreground">{formatTime(item.timestamp)}</span>
            </div>
            <h3 className="font-semibold text-sm line-clamp-2 mb-1">{item.headline}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2">{item.description}</p>
          </div>
        </div>
        <button className="w-full py-2 px-3 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 text-xs font-medium transition-colors">
          Read Article
        </button>
      </div>
    );
  }

  if (item.type === 'rss') {
    return (
      <div className="tactile-card p-4 space-y-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Newspaper className="size-4 text-primary" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{item.source}</span>
            <span className="text-xs text-muted-foreground">{formatTime(item.timestamp)}</span>
          </div>
          <h3 className="font-semibold text-sm">{item.title}</h3>
          <p className="text-sm text-muted-foreground">{item.summary}</p>
        </div>
        <button className="w-full py-2 px-3 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 text-xs font-medium transition-colors">
          Learn More →
        </button>
      </div>
    );
  }

  return null;
}
