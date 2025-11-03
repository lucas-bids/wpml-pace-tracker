import React, { useState } from 'react';
import { PlusIcon, LinkIcon } from 'lucide-react';

interface QuickAddBarProps {
  onAddTicket: (url: string, type: 'Forum' | 'Chat', date: Date) => void;
}

export function QuickAddBar({ onAddTicket }: QuickAddBarProps) {
  const [url, setUrl] = useState('');
  const [type, setType] = useState<'Forum' | 'Chat'>('Forum');
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAddTicket(url.trim(), type, new Date(date));
      setUrl('');
      setDate(() => {
        const today = new Date();
        return today.toISOString().split('T')[0];
      });
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-md border border-gray-100 p-6 mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-4 lg:items-end">
        {/* URL Input - Takes most space */}
        <div className="flex-1">
          <label htmlFor="quick-ticket-url" className="block text-sm font-medium text-gray-300 mb-2">
            Ticket URL
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LinkIcon size={16} className="text-gray-400" />
            </div>
            <input
              id="quick-ticket-url"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://wpml.org/forums/topic/..."
              className="w-full pl-10 pr-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-white placeholder-gray-500"
              required
            />
          </div>
        </div>

        {/* Type Select */}
        <div className="lg:w-32">
          <label htmlFor="quick-ticket-type" className="block text-sm font-medium text-gray-300 mb-2">
            Type
          </label>
          <select
            id="quick-ticket-type"
            value={type}
            onChange={(e) => setType(e.target.value as 'Forum' | 'Chat')}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent appearance-none text-white"
          >
            <option value="Forum">Forum</option>
            <option value="Chat">Chat</option>
          </select>
        </div>

        {/* Date Picker */}
        <div className="lg:w-40">
          <label htmlFor="quick-ticket-date" className="block text-sm font-medium text-gray-300 mb-2">
            Date
          </label>
          <input
            id="quick-ticket-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent text-white [color-scheme:dark]"
            required
          />
        </div>

        {/* Save Button */}
        <div className="lg:w-40">
          <button
            type="submit"
            className="w-full flex items-center justify-center px-5 py-3 bg-emerald-400 hover:bg-emerald-500 text-gray-900 rounded-lg transition font-medium"
          >
            <PlusIcon size={18} className="mr-2" />
            Save Ticket
          </button>
        </div>
      </form>
    </div>
  );
}
