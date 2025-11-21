import { stories } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

export function StoryRail() {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x">
      {stories.map((story, i) => (
        <div key={story.id} className="flex flex-col items-center gap-2 snap-start shrink-0 cursor-pointer group">
          <div className={cn(
            "relative p-1 rounded-full",
            story.isLive 
              ? "bg-gradient-to-tr from-red-500 via-orange-500 to-yellow-500 animate-pulse" 
              : story.hasStory
                ? "bg-gradient-to-tr from-primary via-purple-500 to-blue-500"
                : "bg-border"
          )}>
            <div className="relative">
              <img 
                src={story.avatar} 
                alt={story.name} 
                className="size-16 rounded-full object-cover border-4 border-background group-hover:scale-95 transition-transform duration-300"
              />
              {story.isLive && (
                 <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md border-2 border-background uppercase tracking-wider">
                   Live
                 </div>
              )}
              {i === 0 && !story.isLive && (
                <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-0.5 border-2 border-background">
                  <Plus className="size-3" />
                </div>
              )}
            </div>
          </div>
          <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{story.name}</span>
        </div>
      ))}
    </div>
  );
}