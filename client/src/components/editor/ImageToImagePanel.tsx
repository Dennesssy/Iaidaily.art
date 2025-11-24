import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { editingTools } from '@/lib/editorData';
import { Upload, Wand2, RefreshCw, Download } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface ImageToImagePanelProps {
  sourceImage?: string;
  prompt: string;
  onPromptChange: (prompt: string) => void;
  onImageUpload: (image: string) => void;
  isGenerating: boolean;
  onGenerate: () => void;
  resultImage?: string;
}

export function ImageToImagePanel({
  sourceImage,
  prompt,
  onPromptChange,
  onImageUpload,
  isGenerating,
  onGenerate,
  resultImage
}: ImageToImagePanelProps) {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [strength, setStrength] = useState(0.75);

  return (
    <div className="space-y-6">
      {/* Source Image Upload */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Upload Image</label>
        <div
          onClick={() => {
            onImageUpload('https://images.unsplash.com/photo-1635504494209-f996880690b6?w=800&auto=format&fit=crop&q=60');
            alert('Image uploaded!');
          }}
          className="relative border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-8 text-center cursor-pointer transition-colors group bg-secondary/20 hover:bg-secondary/40"
        >
          <div className="flex flex-col items-center gap-2">
            <Upload className="size-8 text-muted-foreground group-hover:text-primary transition-colors" />
            <p className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              Drop image here or click to upload
            </p>
            <p className="text-xs text-muted-foreground">PNG, JPG, or WebP up to 10MB</p>
          </div>
        </div>
      </div>

      {/* Source Image Preview */}
      {sourceImage && (
        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground">Source</label>
          <div className="rounded-lg overflow-hidden border border-border bg-secondary/30">
            <img src={sourceImage} alt="Source" className="w-full h-auto object-cover max-h-48" />
          </div>
        </div>
      )}

      {/* Editing Tools */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Editing Tools</label>
        <div className="grid grid-cols-3 gap-2">
          {editingTools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setSelectedTool(selectedTool === tool.id ? null : tool.id)}
              className={cn(
                'p-3 rounded-lg border text-center transition-all',
                selectedTool === tool.id
                  ? 'bg-primary/10 border-primary'
                  : 'bg-card border-border hover:border-primary/50'
              )}
            >
              <span className="text-xl block mb-1">{tool.icon}</span>
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">{tool.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Strength */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">
          Transformation Strength: {Math.round(strength * 100)}%
        </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={strength}
          onChange={(e) => setStrength(parseFloat(e.target.value))}
          className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <p className="text-xs text-muted-foreground">Lower = more faithful to original, Higher = more creative freedom</p>
      </div>

      {/* Edit Prompt */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Describe the changes</label>
        <Textarea
          placeholder="Turn into oil painting, make it more vibrant, add dramatic lighting, change style to cyberpunk..."
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          className="bg-secondary/50 border-border resize-none min-h-[100px] focus-visible:ring-1 focus-visible:ring-primary/50"
          disabled={isGenerating}
        />
      </div>

      {/* Advanced Options */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Advanced</label>
        <div className="space-y-2">
          <div>
            <label className="text-xs text-muted-foreground block mb-1">Seed (for reproducibility)</label>
            <Input
              type="number"
              placeholder="Random seed"
              className="bg-secondary/50 border-border h-9"
            />
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <Button
        onClick={onGenerate}
        disabled={isGenerating || !sourceImage || !prompt.trim()}
        className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold shadow-[0_0_20px_rgba(0,150,255,0.3)] transition-all hover:shadow-[0_0_30px_rgba(0,150,255,0.5)]"
      >
        {isGenerating ? (
          <>
            <RefreshCw className="size-4 mr-2 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Wand2 className="size-4 mr-2" />
            Apply Transformation
          </>
        )}
      </Button>

      {/* Result Preview */}
      {resultImage && (
        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground">Result</label>
          <div className="relative rounded-xl overflow-hidden border border-border bg-secondary/30 group">
            <img src={resultImage} alt="Result" className="w-full h-auto object-cover" />
            <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
              <Button
                size="icon"
                className="bg-black/60 hover:bg-black/80 text-white border-none rounded-lg h-9 w-9"
                onClick={() => alert('Image downloaded!')}
              >
                <Download className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
