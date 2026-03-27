import React, { useState } from 'react';
import { Folder, File, Download, Trash2, Search, ChevronRight, HardDrive, FileText, Image as ImageIcon, Music, Video, MoreVertical, Share2, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  mimeType?: string;
  lastModified: string;
}

interface FileExplorerProps {
  childName: string;
  onDownload: (fileId: string) => void;
  onDelete: (fileId: string) => void;
}

const MOCK_FILES: FileItem[] = [
  { id: '1', name: 'Homework_Math.pdf', type: 'file', size: '1.2 MB', mimeType: 'application/pdf', lastModified: '2026-03-26 14:20' },
  { id: '2', name: 'Photos', type: 'folder', lastModified: '2026-03-25 09:15' },
  { id: '3', name: 'Selfie_Beach.jpg', type: 'file', size: '3.4 MB', mimeType: 'image/jpeg', lastModified: '2026-03-24 18:30' },
  { id: '4', name: 'Voice_Memo_01.m4a', type: 'file', size: '0.8 MB', mimeType: 'audio/mp4', lastModified: '2026-03-23 11:45' },
  { id: '5', name: 'TikTok_Draft.mp4', type: 'file', size: '15.2 MB', mimeType: 'video/mp4', lastModified: '2026-03-22 20:10' },
  { id: '6', name: 'Notes.txt', type: 'file', size: '12 KB', mimeType: 'text/plain', lastModified: '2026-03-21 15:00' },
];

export default function FileExplorer({ childName, onDownload, onDelete }: FileExplorerProps) {
  const [files, setFiles] = useState<FileItem[]>(MOCK_FILES);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFiles = files.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleDelete = (id: string, name: string) => {
    // In a real app, we'd use a custom modal. For now, keeping it simple but styling the UI around it.
    if (window.confirm(`Are you sure you want to delete "${name}" from ${childName}'s device?`)) {
      setFiles(files.filter(f => f.id !== id));
      onDelete(id);
    }
  };

  const getFileIcon = (file: FileItem) => {
    if (file.type === 'folder') return <Folder className="text-accent" size={22} />;
    if (file.mimeType?.startsWith('image/')) return <ImageIcon className="text-purple-500" size={22} />;
    if (file.mimeType?.startsWith('video/')) return <Video className="text-orange-500" size={22} />;
    if (file.mimeType?.startsWith('audio/')) return <Music className="text-pink-500" size={22} />;
    if (file.mimeType === 'application/pdf') return <FileText className="text-red-500" size={22} />;
    return <File className="text-zinc-400" size={22} />;
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 hardware-card flex items-center justify-center bg-accent/5 border-accent/10">
            <HardDrive size={24} className="text-accent animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold text-ink dark:text-dark-ink tracking-tight">File Explorer</h2>
            <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Storage Management System</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full border border-zinc-200 dark:border-white/5">
            <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">Storage: 42.8 GB / 128 GB</span>
          </div>
        </div>
      </div>

      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-accent transition-colors" size={18} />
        <input
          type="text"
          placeholder="Command Search Files..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-zinc-100 dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent/20 focus:bg-white dark:focus:bg-zinc-800 transition-all placeholder:text-zinc-400"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-1 bg-zinc-200 dark:bg-zinc-800 rounded-md border border-zinc-300 dark:border-white/10">
          <span className="text-[10px] font-mono font-bold text-zinc-500">CMD + F</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {filteredFiles.map((file, index) => (
            <motion.div
              key={file.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
              className="group flex items-center justify-between p-4 hardware-card hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-900 rounded-2xl flex items-center justify-center shrink-0 border border-zinc-200 dark:border-white/5 group-hover:bg-accent/5 transition-colors">
                  {getFileIcon(file)}
                </div>
                <div className="min-w-0 space-y-1">
                  <h4 className="text-base font-display font-bold text-ink dark:text-dark-ink truncate group-hover:text-accent transition-colors">{file.name}</h4>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                      {file.type === 'folder' ? 'Directory' : file.size}
                    </span>
                    <div className="w-1 h-1 bg-zinc-300 dark:bg-zinc-700 rounded-full" />
                    <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                      {file.lastModified}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                  {file.type === 'file' && (
                    <button
                      onClick={(e) => { e.stopPropagation(); onDownload(file.id); }}
                      className="p-2.5 text-zinc-400 hover:text-accent hover:bg-accent/10 rounded-xl transition-all"
                      title="Download"
                    >
                      <Download size={18} />
                    </button>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(file.id, file.name); }}
                    className="p-2.5 text-zinc-400 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                  <button className="p-2.5 text-zinc-400 hover:text-accent hover:bg-accent/10 rounded-xl transition-all">
                    <Share2 size={18} />
                  </button>
                </div>
                <div className="w-10 h-10 flex items-center justify-center text-zinc-300 dark:text-zinc-700 group-hover:text-accent transition-colors">
                  <ChevronRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredFiles.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-zinc-500 space-y-4">
            <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
              <Search size={32} className="text-zinc-400" />
            </div>
            <div className="text-center">
              <p className="text-lg font-display font-bold text-ink dark:text-dark-ink">No files detected</p>
              <p className="text-sm font-medium text-zinc-400">Try refining your search parameters.</p>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 hardware-card bg-accent/5 border-accent/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Info size={16} className="text-accent" />
          <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-widest">System Note: All file operations are logged and encrypted.</span>
        </div>
        <button className="text-[10px] font-black text-accent uppercase tracking-widest hover:underline">View Audit Log</button>
      </div>
    </div>
  );
}
