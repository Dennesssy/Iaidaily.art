import { posts } from "@/lib/data";
import { Heart, MessageCircle, Share2, MoreHorizontal, Play, MapPin, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function FeedGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
      {posts.map((post) => (
        <MediaCard key={post.id} post={post} />
      ))}
    </div>
  );
}

function MediaCard({ post }: { post: any }) {
  const [isHovered, setIsHovered] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <div 
      className="group relative bg-card rounded-3xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-primary/5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-20 bg-gradient-to-b from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-2">
          <div className="bg-white/10 backdrop-blur-md rounded-full px-2 py-1 flex items-center gap-1 border border-white/10">
            <span className="text-xs font-medium text-white">Sora 2.0</span>
          </div>
          {post.location && (
             <div className="bg-black/40 backdrop-blur-md rounded-full px-2 py-1 flex items-center gap-1 border border-white/5">
                <MapPin className="size-3 text-white/70" />
                <span className="text-xs text-white/90">{post.location}</span>
             </div>
          )}
        </div>
        <button className="text-white/80 hover:text-white transition-colors bg-black/20 backdrop-blur-sm p-1.5 rounded-full hover:bg-black/40">
          <MoreHorizontal className="size-5" />
        </button>
      </div>

      {/* Media */}
      <div className="aspect-[4/5] md:aspect-square relative overflow-hidden bg-muted">
        <img 
          src={post.content} 
          alt="Content" 
          className={cn(
            "w-full h-full object-cover transition-transform duration-700 will-change-transform",
            isHovered ? "scale-105" : "scale-100"
          )}
        />
        
        {post.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-colors">
            <div className={cn(
              "size-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center transition-all duration-300",
              isHovered ? "scale-100 opacity-100" : "scale-90 opacity-0 md:opacity-100"
            )}>
              <Play className="size-8 text-white fill-white ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* Footer / Actions Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent pt-16">
        <div className="flex items-end justify-between gap-4">
           <div className="flex-1 min-w-0">
             <div className="flex items-center gap-2 mb-2">
               <img src={post.user.avatar} className="size-8 rounded-full border border-white/20" alt={post.user.name} />
               <span className="font-semibold text-white text-sm hover:underline cursor-pointer">{post.user.handle}</span>
             </div>
             <p className="text-sm text-white/90 line-clamp-2 mb-3 font-light leading-snug">
               {post.caption}
             </p>
           </div>
           
           <div className="flex flex-col gap-3 items-center pb-1">
              <button 
                onClick={() => setLiked(!liked)}
                className="group/btn flex flex-col items-center gap-1"
              >
                <div className={cn(
                  "p-2 rounded-full backdrop-blur-md transition-colors",
                  liked ? "bg-primary/20 text-primary" : "bg-white/10 text-white hover:bg-white/20"
                )}>
                   <Heart className={cn("size-5", liked && "fill-primary")} />
                </div>
                <span className="text-[10px] font-medium text-white/80">{post.likes}</span>
              </button>
              
              <button className="group/btn flex flex-col items-center gap-1">
                <div className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md transition-colors">
                   <MessageCircle className="size-5" />
                </div>
                <span className="text-[10px] font-medium text-white/80">{post.comments}</span>
              </button>

              <button className="group/btn flex flex-col items-center gap-1">
                <div className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md transition-colors">
                   <Share2 className="size-5" />
                </div>
              </button>
           </div>
        </div>
      </div>
    </div>
  );
}