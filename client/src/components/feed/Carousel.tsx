import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const carouselItems = [
  { id: 1, title: 'Cyberpunk Dreams', image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6be?w=500&auto=format&fit=crop&q=60', views: '2.3M' },
  { id: 2, title: 'Neon Nights', image: 'https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=500&auto=format&fit=crop&q=60', views: '1.8M' },
  { id: 3, title: 'Digital Art', image: 'https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?w=500&auto=format&fit=crop&q=60', views: '5.2M' },
  { id: 4, title: 'Future City', image: 'https://images.unsplash.com/photo-1635504494209-f996880690b6?w=500&auto=format&fit=crop&q=60', views: '3.1M' },
  { id: 5, title: 'Tech Vibe', image: 'https://images.unsplash.com/photo-1637282159290-1d834f58a2f3?w=500&auto=format&fit=crop&q=60', views: '4.7M' },
  { id: 6, title: 'Liquid Dreams', image: 'https://images.unsplash.com/photo-1611339555312-e607c90352fd?w=500&auto=format&fit=crop&q=60', views: '2.9M' },
];

export function Carousel() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const checkScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
      }
    };

    checkScroll();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      return () => container.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="relative group">
      {/* Navigation Buttons */}
      {canScrollLeft && (
        <Button
          size="icon"
          variant="outline"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/60 border-white/20 hover:bg-black/80 text-white backdrop-blur-md transition-all"
          onClick={() => scroll('left')}
        >
          <ChevronLeft className="size-5" />
        </Button>
      )}

      {canScrollRight && (
        <Button
          size="icon"
          variant="outline"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/60 border-white/20 hover:bg-black/80 text-white backdrop-blur-md transition-all"
          onClick={() => scroll('right')}
        >
          <ChevronRight className="size-5" />
        </Button>
      )}

      {/* Carousel Container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x"
      >
        {carouselItems.map((item) => (
          <div
            key={item.id}
            className="flex-shrink-0 w-64 snap-start group/card cursor-pointer"
            onClick={() => alert(`Opening: ${item.title}`)}
          >
            <div className="relative h-72 rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-primary/5">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-white/70">{item.views} views</p>
              </div>

              {/* Badge */}
              <div className="absolute top-3 left-3 bg-primary/80 text-white text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm">
                Trending
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
