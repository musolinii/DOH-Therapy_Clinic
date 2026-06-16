/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  User, 
  CheckCheck, 
  Check, 
  Sparkles, 
  Bell,
  HeartCursor
} from 'lucide-react';
import { InternalMessage, User as StaffType } from '../types';

interface MessagesTabProps {
  messages: InternalMessage[];
  users: StaffType[];
  currentUserId: string;
  onSendMessage: (receiverId: string, text: string) => void;
}

export default function MessagesTab({
  messages,
  users,
  currentUserId,
  onSendMessage
}: MessagesTabProps) {
  
  const currentUser = users.find(u => u.id === currentUserId);
  
  // Find other users to talk to
  const partners = users.filter(u => u.id !== currentUserId);
  const [activePartnerId, setActivePartnerId] = useState<string>(partners[0]?.id || '');
  const [typedText, setTypedText] = useState('');

  const activePartner = users.find(u => u.id === activePartnerId);

  // Filter messages between current user and selected partner
  const chatMessages = messages.filter(msg => 
    (msg.senderId === currentUserId && msg.receiverId === activePartnerId) ||
    (msg.senderId === activePartnerId && msg.receiverId === currentUserId)
  ).sort((a,b) => a.sentAt.localeCompare(b.sentAt));

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedText.trim() || !activePartnerId) return;

    onSendMessage(activePartnerId, typedText.trim());
    setTypedText('');
  };

  // Unread badge calculations for sidebar
  const getUnreadCount = (partnerId: string) => {
    return messages.filter(m => 
      m.senderId === partnerId && 
      m.receiverId === currentUserId && 
      !m.isRead
    ).length;
  };

  return (
    <div id="messaging-workspace" className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-fade-in text-slate-800">
      
      {/* SIDEBAR: ACTIVE CHAT THREADS */}
      <div id="chats-sidebar-threads" className="md:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 flex flex-col h-[calc(100vh-140px)] min-h-[400px]">
        <div className="flex items-center gap-1.5 mb-4 border-b border-rose-50 pb-3">
          <MessageSquare className="w-5 h-5 text-indigo-500" />
          <h2 className="text-sm font-black text-slate-950 uppercase tracking-wide">Communication Desk</h2>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
          {partners.map((p) => {
            const isSelected = p.id === activePartnerId;
            const unread = getUnreadCount(p.id);
            
            return (
              <button
                key={p.id}
                id={`btn-message-partner-${p.id}`}
                onClick={() => setActivePartnerId(p.id)}
                className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between transition group ${
                  isSelected 
                    ? 'border-indigo-500 bg-indigo-50/50 shadow-3xs' 
                    : 'border-slate-100 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-slate-100 group-hover:bg-indigo-100 rounded-lg text-slate-600 group-hover:text-indigo-600 transition">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-xs text-slate-900 block group-hover:text-indigo-800 transition">
                      {p.fullName}
                    </span>
                    <span className="text-[9.5px] uppercase font-bold text-slate-400 font-mono">
                      {p.role}
                    </span>
                  </div>
                </div>

                {unread > 0 && (
                  <span className="bg-rose-500 text-white font-extrabold text-[10px] w-5 h-5 flex items-center justify-center rounded-full shadow-3xs">
                    {unread}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* CORE DISPLAY PANEL: ACTIVE COMM CONSOLE */}
      <div id="chat-conversation-panel" className="md:col-span-8 bg-white border border-slate-200 rounded-2xl flex flex-col h-[calc(100vh-140px)] min-h-[400px]">
        {activePartner ? (
          <>
            {/* Thread header */}
            <div className="p-4 border-b border-slate-150 flex items-center justify-between bg-slate-50/80 rounded-t-2xl">
              <div>
                <h3 className="text-xs font-black text-slate-900">{activePartner.fullName}</h3>
                <span className="text-[9.5px] text-indigo-600 bg-indigo-50 font-bold px-1.5 py-0.5 rounded uppercase font-mono tracking-wider">
                  Contact Role: {activePartner.role}
                </span>
              </div>
              
              <div className="text-[10.5px] text-slate-400 font-medium flex items-center gap-1.5 bg-white border border-slate-200/50 px-3 py-1.5 rounded-lg shadow-3xs">
                <Bell className="w-3.5 h-3.5 text-teal-500" />
                <span>Secure Dialogue Line Active</span>
              </div>
            </div>

            {/* Message streams bubble */}
            <div id="messages-scroller" className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/40 custom-scrollbar">
              {chatMessages.length > 0 ? (
                chatMessages.map((msg) => {
                  const isSentByMe = msg.senderId === currentUserId;
                  
                  return (
                    <div 
                      key={msg.id} 
                      className={`flex ${isSentByMe ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`p-3.5 max-w-[70%] rounded-2xl text-xs gap-1.5 shadow-3xs flex flex-col ${
                        isSentByMe 
                          ? 'bg-gradient-to-r from-teal-600 to-indigo-600 text-white rounded-br-none' 
                          : 'bg-white border text-slate-800 rounded-bl-none'
                      }`}>
                        <p className="leading-relaxed font-normal">{msg.messageBody}</p>
                        <div className="flex justify-end items-center gap-1 text-[9px] opacity-75 self-end">
                          <span>
                            {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          {isSentByMe && (
                            msg.isRead ? <CheckCheck className="w-3.5 h-3.5" /> : <Check className="w-3.5 h-3.5" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-16 text-slate-400">
                  <MessageSquare className="w-8 h-8 text-slate-300 mx-auto mb-1.5" />
                  No messages exchanged on this thread yet. Write a message below to start talking.
                </div>
              )}
            </div>

            {/* Input keyboard row */}
            <form onSubmit={handleSend} className="p-4 border-t border-slate-150 flex gap-2">
              <input 
                id="message-text-input"
                type="text"
                placeholder={`Write message to ${activePartner.fullName}...`}
                value={typedText}
                onChange={(e) => setTypedText(e.target.value)}
                className="flex-1 p-3 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="px-4.5 bg-indigo-600 hover:bg-teal-600 hover:scale-102 hover:-rotate-1 text-white font-bold rounded-xl shadow-xs transition duration-150"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>
          </>
        ) : (
          <div className="text-center p-12 text-slate-400 flex flex-col justify-center h-full items-center">
            <MessageSquare className="w-10 h-10 text-slate-300 mb-1" />
            No chat thread active.
          </div>
        )}
      </div>

    </div>
  );
}
