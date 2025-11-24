import { agents } from '@/lib/businessData';
import { Activity, Zap, Pause, Play, Edit, Copy, Trash2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface AgentManagerProps {
  onSelectAgent?: (agent: any) => void;
}

export function AgentManager({ onSelectAgent }: AgentManagerProps) {
  const [agentStates, setAgentStates] = useState<Record<number, boolean>>(
    agents.reduce((acc, agent) => ({ ...acc, [agent.id]: agent.status === 'active' }), {})
  );

  const toggleAgent = (id: number) => {
    setAgentStates(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">
          AI Agents
        </h3>
        <Button 
          size="sm" 
          className="h-8 px-3 bg-primary hover:bg-primary/90 text-white text-xs font-medium"
          onClick={() => alert('Add new agent')}
        >
          + New Agent
        </Button>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto no-scrollbar">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="p-4 rounded-lg border border-border bg-card hover:border-primary/30 transition-all group cursor-pointer"
            onClick={() => onSelectAgent?.(agent)}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-sm">{agent.name}</h4>
                  <span className={cn(
                    'text-xs font-bold px-2 py-0.5 rounded-full',
                    agentStates[agent.id] ? 'bg-green-500/20 text-green-600' : 'bg-muted/50 text-muted-foreground'
                  )}>
                    {agentStates[agent.id] ? 'ACTIVE' : 'PAUSED'}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1">{agent.description}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); toggleAgent(agent.id); }}
                className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
              >
                {agentStates[agent.id] ? (
                  <Pause className="size-4 text-primary" />
                ) : (
                  <Play className="size-4 text-muted-foreground" />
                )}
              </button>
            </div>

            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{agent.instructions}</p>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="size-3" />
                <span>Last run: {formatTime(agent.lastRun)}</span>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={(e) => { e.stopPropagation(); alert('Agent config opened'); }} className="p-1 hover:bg-secondary rounded">
                  <Edit className="size-3" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); alert('Agent duplicated'); }} className="p-1 hover:bg-secondary rounded">
                  <Copy className="size-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
