'use client'

import { Phone, Video, Search, Image as ImageIcon, FileText } from "lucide-react";

export default function ChatInfoPanel({ user }) {
  if (!user) return null;

  const displayName = user.displayName || user.username || 'Unknown';
  const handle = `@${user.username || 'unknown'}`;
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <div className="hidden xl:flex w-80 flex-shrink-0 border-l border-border-muted bg-bg flex-col overflow-y-auto">
      {/* Profile */}
      <div className="p-6 flex flex-col items-center border-b border-border-muted">
        {user.avatar_url ? (
          <img
            src={user.avatar_url}
            alt={displayName}
            className="w-24 h-24 rounded-full object-cover mb-4 shadow-sm border-4 border-bg-light"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-primary text-4xl font-bold mb-4 shadow-sm border-4 border-bg-light">
            {initial}
          </div>
        )}
        <h2 className="text-xl font-bold text-text">{displayName}</h2>
        <p className="text-text-muted text-sm mb-4">{handle}</p>

        <div className="flex space-x-3 w-full justify-center">
          {[
            { icon: <Phone className="w-4 h-4" />, label: 'Audio' },
            { icon: <Video className="w-4 h-4" />, label: 'Video' },
            { icon: <Search className="w-4 h-4" />, label: 'Search' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center">
              <button className="w-10 h-10 rounded-full bg-bg-light border border-border-muted flex items-center justify-center text-text mb-1 hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-all">
                {icon}
              </button>
              <span className="text-xs text-text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Shared content */}
      <div className="p-6 space-y-6">
        {/* Shared Media */}
        <div>
          <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3 flex items-center justify-between">
            Shared Media
            <span className="text-primary cursor-pointer normal-case tracking-normal text-xs">See all</span>
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {/* Placeholders — replace with actual shared media when API supports it */}
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="aspect-square bg-bg-light border border-border-muted rounded-lg flex items-center justify-center text-text-muted hover:border-primary/50 transition-colors cursor-pointer"
              >
                <ImageIcon className="w-6 h-6 opacity-50" />
              </div>
            ))}
          </div>
        </div>

        {/* Shared Files */}
        <div>
          <h3 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3">Files</h3>
          <div className="space-y-3">
            {[1, 2].map(i => (
              <div
                key={i}
                className="flex items-center p-3 bg-bg-light border border-border-muted rounded-xl hover:border-primary/50 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mr-3">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text truncate">Project_Brief_v{i}.pdf</p>
                  <p className="text-xs text-text-muted">2.4 MB • 2 days ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
