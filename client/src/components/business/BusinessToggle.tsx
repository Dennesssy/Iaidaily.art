import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BusinessToggleProps {
  isBusinessMode: boolean;
  onToggle: (mode: boolean) => void;
}

export function BusinessToggle({ isBusinessMode, onToggle }: BusinessToggleProps) {
  return (
    <button
      onClick={() => onToggle(!isBusinessMode)}
      className={cn(
        'flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-300',
        isBusinessMode
          ? 'bg-primary/10 border-primary text-primary shadow-[0_0_15px_rgba(0,150,255,0.2)]'
          : 'bg-card border-border text-muted-foreground hover:border-primary/50'
      )}
    >
      <Building2 className="size-4" />
      <span className="text-sm font-medium">Business</span>
      <span className={cn(
        'ml-1 text-xs font-semibold px-2 py-0.5 rounded-full',
        isBusinessMode ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
      )}>
        {isBusinessMode ? 'ON' : 'OFF'}
      </span>
    </button>
  );
}
