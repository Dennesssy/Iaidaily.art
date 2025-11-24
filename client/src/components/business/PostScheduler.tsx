import { scheduledPosts } from '@/lib/businessData';
import { Calendar, Clock, Zap, Edit, Trash2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function PostScheduler() {
  const [posts, setPosts] = useState(scheduledPosts);

  const formatScheduleTime = (date: Date) => {
    const now = new Date();
    const diff = date.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 24) return `in ${Math.floor(hours / 24)}d`;
    if (hours > 0) return `in ${hours}h ${mins}m`;
    return 'in minutes';
  };

  const cancelPost = (id: number) => {
    setPosts(posts.filter(p => p.id !== id));
    alert('Post cancelled');
  };

  const editPost = (id: number) => {
    alert(`Editing post ${id}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">
          Scheduled Posts
        </h3>
        <Button 
          size="sm" 
          className="h-8 px-3 bg-primary hover:bg-primary/90 text-white text-xs font-medium"
          onClick={() => alert('Schedule new post')}
        >
          + Schedule
        </Button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto no-scrollbar">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
            <Calendar className="size-8 mb-2 opacity-50" />
            <p className="text-sm">No scheduled posts</p>
          </div>
        ) : (
          posts.map((post) => (
            <div
              key={post.id}
              className="p-4 rounded-lg border border-border bg-card hover:border-primary/30 transition-all group"
            >
              <div className="flex gap-3">
                <img src={post.image} alt="Post" className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground line-clamp-2 mb-2">{post.content}</p>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full">
                      <Clock className="size-3" />
                      {formatScheduleTime(post.scheduledTime)}
                    </div>
                    <span className="text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full">{post.model}</span>
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => editPost(post.id)}
                      className="p-1 hover:bg-secondary rounded text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Edit className="size-3" />
                    </button>
                    <button
                      onClick={() => cancelPost(post.id)}
                      className="p-1 hover:bg-secondary rounded text-muted-foreground hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
