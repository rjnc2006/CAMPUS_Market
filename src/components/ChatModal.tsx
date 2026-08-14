import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Send, 
  BookOpen, 
  MapPin, 
  DollarSign, 
  ShieldCheck, 
  Sparkles,
  CheckCheck
} from 'lucide-react';
import { BookListing, ChatMessage, SellerInfo } from '../types';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  book: BookListing | null;
  currentUser: SellerInfo;
  onMakeOffer: (book: BookListing) => void;
}

const QUICK_REPLIES = [
  'Hi! Is this textbook still available?',
  'Can we meet near the Central Library for exchange?',
  'What time works best for you today?',
  'Are the pages clean with no pencil markings?'
];

export const ChatModal: React.FC<ChatModalProps> = ({
  isOpen,
  onClose,
  book,
  currentUser,
  onMakeOffer
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize simulated chat history when a book is selected
  useEffect(() => {
    if (book) {
      setMessages([
        {
          id: 'msg-1',
          conversationId: `conv-${book.id}`,
          senderId: book.seller.id,
          senderName: book.seller.name,
          senderAvatar: book.seller.avatar,
          recipientId: currentUser.id,
          text: `Hey there! Thanks for your interest in "${book.title}". I'm on campus today at ${book.campus} if you'd like to inspect the condition or exchange.`,
          timestamp: 'Just now',
          isRead: true,
          bookId: book.id
        }
      ]);
    }
  }, [book, currentUser.id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen || !book) return null;

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      conversationId: `conv-${book.id}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      recipientId: book.seller.id,
      text: text.trim(),
      timestamp: 'Just now',
      isRead: true,
      bookId: book.id
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate seller auto-reply after 1.2 seconds
    setTimeout(() => {
      let replyText = `Sounds great! I'm usually near the academic block between 2 PM and 5 PM. Does 3:30 PM work for you?`;
      if (text.toLowerCase().includes('offer') || text.toLowerCase().includes('₹') || text.toLowerCase().includes('price')) {
        replyText = `Thanks for the offer! That price looks reasonable. Let's meet at the library staircase.`;
      } else if (text.toLowerCase().includes('available')) {
        replyText = `Yes, it's definitely still available! Kept safely in my locker.`;
      }

      const sellerReply: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        conversationId: `conv-${book.id}`,
        senderId: book.seller.id,
        senderName: book.seller.name,
        senderAvatar: book.seller.avatar,
        recipientId: currentUser.id,
        text: replyText,
        timestamp: 'Just now',
        isRead: true,
        bookId: book.id
      };
      setMessages(prev => [...prev, sellerReply]);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[600px] animate-in zoom-in-95 duration-150">
        
        {/* Chat Header */}
        <div className="px-5 py-3.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={book.seller.avatar}
                alt={book.seller.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/40"
              />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900 absolute bottom-0 right-0" />
            </div>

            <div>
              <div className="flex items-center gap-1">
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  {book.seller.name}
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {book.campus} • Typically replies in {book.seller.responseTime || '10 mins'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onMakeOffer(book);
              }}
              className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-xs font-bold flex items-center gap-1 hover:bg-purple-100 transition-colors"
            >
              <DollarSign className="w-3.5 h-3.5" />
              Make Offer
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Book Context Banner */}
        <div className="px-4 py-2.5 bg-indigo-50/60 dark:bg-indigo-950/30 border-b border-indigo-100 dark:border-indigo-900/50 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={book.imageUrl}
              alt={book.title}
              className="w-8 h-10 object-cover rounded-md shrink-0 shadow-xs"
            />
            <div className="truncate">
              <span className="font-bold text-slate-900 dark:text-white truncate block">
                {book.title}
              </span>
              <span className="text-slate-500 text-[11px]">
                {book.condition} Condition • {book.currency}{book.price}
              </span>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 block">
              {book.currency}{book.price}
            </span>
          </div>
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/30 dark:bg-slate-950/30">
          {messages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;

            return (
              <div
                key={msg.id}
                className={`flex gap-2.5 max-w-[85%] ${isMe ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {!isMe && (
                  <img
                    src={msg.senderAvatar}
                    alt={msg.senderName}
                    className="w-7 h-7 rounded-full object-cover shrink-0 mt-1"
                  />
                )}

                <div>
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      isMe
                        ? 'bg-indigo-600 text-white rounded-tr-xs'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 shadow-xs rounded-tl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  
                  <div className={`flex items-center gap-1 mt-1 text-[10px] text-slate-400 ${isMe ? 'justify-end' : ''}`}>
                    <span>{msg.timestamp}</span>
                    {isMe && <CheckCheck className="w-3 h-3 text-indigo-500" />}
                  </div>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Reply Chips */}
        <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-1.5 overflow-x-auto text-[11px]">
          <span className="text-slate-400 font-semibold shrink-0">Quick:</span>
          {QUICK_REPLIES.map((qr, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(qr)}
              className="shrink-0 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-600 dark:text-slate-300 transition-colors"
            >
              {qr}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2">
          <input
            id="chat-message-input"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type a message to the seller..."
            className="flex-1 px-4 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button
            id="send-chat-btn"
            onClick={() => handleSendMessage()}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
