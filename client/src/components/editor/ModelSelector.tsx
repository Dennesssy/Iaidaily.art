import { imageModels } from '@/lib/editorData';
import { Check, Zap, Sparkles, Gauge } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface ModelSelectorProps {
  selectedModel: string;
  onSelectModel: (modelId: string) => void;
  capability?: 'text-to-image' | 'image-to-image';
}

export function ModelSelector({ selectedModel, onSelectModel, capability }: ModelSelectorProps) {
  const [showDetails, setShowDetails] = useState<string | null>(null);

  const filteredModels = capability
    ? imageModels.filter(m => m.capabilities.includes(capability))
    : imageModels;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">
          {capability === 'text-to-image' ? 'Text-to-Image Models' : capability === 'image-to-image' ? 'Image-to-Image Models' : 'All Models'}
        </h3>
        <button 
          onClick={() => alert('Model Management Dashboard opened')}
          className="text-xs text-primary hover:text-primary/80 transition-colors font-medium cursor-pointer"
        >
          Manage →
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {filteredModels.map((model) => (
          <div
            key={model.id}
            onClick={() => onSelectModel(model.id)}
            className={cn(
              'p-3 rounded-xl border transition-all cursor-pointer group',
              selectedModel === model.id
                ? 'bg-primary/10 border-primary shadow-[0_0_15px_rgba(0,150,255,0.3)]'
                : 'bg-card border-border hover:border-primary/50 hover:bg-card/80'
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <span className="text-lg mt-0.5">{model.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-semibold text-sm">{model.name}</h4>
                    <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">{model.category}</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{model.description}</p>
                  
                  <div className="flex items-center gap-3 mt-2 text-xs">
                    <div className="flex items-center gap-1">
                      <Zap className="size-3 text-yellow-500" />
                      <span>{model.speed}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Sparkles className="size-3 text-purple-500" />
                      <span>{model.quality}</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <Gauge className="size-3" />
                      <span>{model.cost}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedModel === model.id && (
                <div className="mt-1 p-1 rounded-full bg-primary text-white">
                  <Check className="size-4" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
