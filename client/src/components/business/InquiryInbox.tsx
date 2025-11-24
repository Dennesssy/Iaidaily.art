import { businessInquiries } from '@/lib/businessData';
import { Send, Archive, Trash2, Star, Clock, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function InquiryInbox() {
  const [inquiries, setInquiries] = useState(businessInquiries);
  const [selectedId, setSelectedId] = useState<number | null>(inquiries[0]?.id);
  const [replyText, setReplyText] = useState('');
  const [filter, setFilter] = useState<'all' | 'unread' | 'opportunities'>('all');

  const selected = inquiries.find(i => i.id === selectedId);
  const filtered = inquiries.filter(i => {
    if (filter === 'unread') return i.status === 'unread';
    if (filter === 'opportunities') return ['opportunity', 'offer'].includes(i.type);
    return true;
  });

  const markAsRead = (id: number) => {
    setInquiries(inquiries.map(i => i.id === id ? { ...i, status: 'read' } : i));
  };

  const handleReply = () => {
    if (selected) {
      alert(`Reply sent to ${selected.user.name}!`);
      setReplyText('');
    }
  };

  const deleteInquiry = (id: number) => {
    setInquiries(inquiries.filter(i => i.id !== id));
    setSelectedId(null);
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

  const unreadCount = inquiries.filter(i => i.status === 'unread').length;

  return (
    <div className="flex gap-4 h-96">
      {/* Inquiry List */}
      <div className="w-64 flex flex-col border border-border rounded-lg overflow-hidden">
        <div className="p-4 border-b border-border bg-card/50 space-y-3">
          <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">
            Business Inquiries {unreadCount > 0 && <span className="text-primary">({unreadCount})</span>}
          </h3>
          <div className="flex gap-1">
            {[
              { id: 'all', label: 'All' },
              { id: 'unread', label: 'New' },
              { id: 'opportunities', label: 'Offers' }
            ].map((tab: any) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  'px-2 py-1 rounded text-xs font-medium border transition-all',
                  filter === tab.id
                    ? 'bg-primary text-white border-primary'
                    : 'bg-muted text-muted-foreground border-border hover:border-primary/50'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {filtered.map((inquiry) => (
            <button
              key={inquiry.id}
              onClick={() => { setSelectedId(inquiry.id); markAsRead(inquiry.id); }}
              className={cn(
                'w-full p-3 border-b border-border text-left transition-colors hover:bg-secondary/50',
                selectedId === inquiry.id ? 'bg-primary/10 border-primary' : '',
                inquiry.status === 'unread' ? 'bg-secondary/30' : ''
              )}
            >
              <div className="flex items-start gap-2">
                <img src={inquiry.user.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate">{inquiry.user.name}</p>
                  <p className="text-xs text-muted-foreground truncate line-clamp-1">{inquiry.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{formatTime(inquiry.timestamp)}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Reply Panel */}
      <div className="flex-1 flex flex-col border border-border rounded-lg overflow-hidden">
        {selected ? (
          <>
            <div className="p-4 border-b border-border bg-card/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={selected.user.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm">{selected.user.name}</p>
                  <p className="text-xs text-muted-foreground">{selected.user.handle}</p>
                </div>
              </div>
              <button
                onClick={() => deleteInquiry(selected.id)}
                className="p-1.5 hover:bg-secondary rounded transition-colors"
              >
                <Trash2 className="size-4 text-muted-foreground" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="p-3 rounded-lg bg-secondary/50 border border-border">
                <p className="text-sm text-foreground">{selected.message}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                  <Clock className="size-3" />
                  {formatTime(selected.timestamp)}
                </div>
              </div>

              <div className="flex gap-2 flex-wrap">
                <span className={cn(
                  'text-xs font-semibold px-2 py-1 rounded-full',
                  selected.type === 'inquiry' ? 'bg-blue-500/20 text-blue-600' :
                  selected.type === 'opportunity' ? 'bg-green-500/20 text-green-600' :
                  selected.type === 'question' ? 'bg-yellow-500/20 text-yellow-600' :
                  'bg-purple-500/20 text-purple-600'
                )}>
                  {selected.type}
                </span>
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">#{selected.tag}</span>
              </div>
            </div>

            <div className="p-4 border-t border-border space-y-3">
              <Textarea
                placeholder="Type your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="bg-secondary/50 border-border resize-none min-h-[80px] text-sm focus-visible:ring-1 focus-visible:ring-primary/50"
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleReply}
                  disabled={!replyText.trim()}
                  className="flex-1 h-9 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium"
                >
                  <Send className="size-4 mr-2" />
                  Send Reply
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <MessageSquare className="size-8 opacity-50" />
          </div>
        )}
      </div>
    </div>
  );
}
