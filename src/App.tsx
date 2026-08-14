import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HowItWorks } from './components/HowItWorks';
import { FeaturedBooks } from './components/FeaturedBooks';
import { AIMatchStudio } from './components/AIMatchStudio';
import { CategoriesSection } from './components/CategoriesSection';
import { StudentBenefits } from './components/StudentBenefits';
import { TestimonialsSection } from './components/TestimonialsSection';
import { MarketplaceView } from './components/MarketplaceView';
import { StudentDashboard } from './components/StudentDashboard';
import { SellBookModal } from './components/SellBookModal';
import { BookDetailsModal } from './components/BookDetailsModal';
import { ChatModal } from './components/ChatModal';
import { MakeOfferModal } from './components/MakeOfferModal';
import { SellerProfileModal } from './components/SellerProfileModal';
import { Footer } from './components/Footer';
import { Toast, ToastMessage } from './components/Toast';

import { 
  INITIAL_BOOKS, 
  CURRENT_USER, 
  INITIAL_OFFERS, 
  INITIAL_NOTIFICATIONS 
} from './data/mockData';
import { BookListing, BookCategory, Offer, NotificationItem, SellerInfo } from './types';

export function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'home' | 'marketplace' | 'sell' | 'aimatch' | 'dashboard'>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Theme State - Default to Sophisticated Dark
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('campus_market_theme');
    if (saved) return saved === 'dark';
    return true; // Default to Sophisticated Dark
  });

  // Data State with LocalStorage fallback
  const [books, setBooks] = useState<BookListing[]>(() => {
    const saved = localStorage.getItem('campus_market_books');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_BOOKS;
  });

  const [savedBookIds, setSavedBookIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('campus_market_saved_ids');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return ['book-1', 'book-4'];
  });

  const [offers, setOffers] = useState<Offer[]>(() => {
    const saved = localStorage.getItem('campus_market_offers');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_OFFERS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('campus_market_notifications');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_NOTIFICATIONS;
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Modals & Selected Objects
  const [isSellModalOpen, setIsSellModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<BookListing | null>(null);
  const [selectedBook, setSelectedBook] = useState<BookListing | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [chattingBook, setChattingBook] = useState<BookListing | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [offeringBook, setOfferingBook] = useState<BookListing | null>(null);
  const [isOfferOpen, setIsOfferOpen] = useState(false);
  const [viewingSeller, setViewingSeller] = useState<SellerInfo | null>(null);
  const [isSellerProfileOpen, setIsSellerProfileOpen] = useState(false);

  // Sync theme to document class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Persist State
  useEffect(() => {
    localStorage.setItem('campus_market_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('campus_market_saved_ids', JSON.stringify(savedBookIds));
  }, [savedBookIds]);

  useEffect(() => {
    localStorage.setItem('campus_market_offers', JSON.stringify(offers));
  }, [offers]);

  useEffect(() => {
    localStorage.setItem('campus_market_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Helper Toast Dispatcher
  const showToast = (type: ToastMessage['type'], title: string, description?: string) => {
    const id = `toast-${Date.now()}`;
    setToasts(prev => [...prev, { id, type, title, description }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const handleDismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Actions
  const handleToggleSave = (bookId: string) => {
    if (savedBookIds.includes(bookId)) {
      setSavedBookIds(prev => prev.filter(id => id !== bookId));
      showToast('info', 'Removed from saved wishlist');
    } else {
      setSavedBookIds(prev => [...prev, bookId]);
      showToast('success', 'Added to saved wishlist', 'View all saved items in your student dashboard.');
    }
  };

  const handleOpenSellModal = () => {
    setEditingBook(null);
    setIsSellModalOpen(true);
  };

  const handleEditBook = (book: BookListing) => {
    setEditingBook(book);
    setIsSellModalOpen(true);
  };

  const handleSaveListing = (book: BookListing) => {
    const isEdit = books.some(b => b.id === book.id);
    if (isEdit) {
      setBooks(prev => prev.map(b => b.id === book.id ? book : b));
      showToast('success', 'Listing Updated', `"${book.title}" changes have been saved.`);
    } else {
      setBooks(prev => [book, ...prev]);
      showToast('ai', 'Listing Published Live!', `"${book.title}" is now active and matchable on campus.`);
    }
  };

  const handleDeleteListing = (bookId: string) => {
    setBooks(prev => prev.filter(b => b.id !== bookId));
    showToast('info', 'Listing Deleted', 'The textbook listing has been permanently removed.');
  };

  const handleSelectBook = (book: BookListing) => {
    setSelectedBook(book);
    setIsDetailsOpen(true);
  };

  const handleContactSeller = (book: BookListing) => {
    setChattingBook(book);
    setIsChatOpen(true);
  };

  const handleMakeOffer = (book: BookListing) => {
    setOfferingBook(book);
    setIsOfferOpen(true);
  };

  const handleSubmitOffer = (newOffer: Offer) => {
    setOffers(prev => [newOffer, ...prev]);
    showToast('success', `Offer Sent to ${newOffer.sellerName}!`, `Offered ₹${newOffer.offeredPrice} for "${newOffer.bookTitle}".`);
    
    // Add simulated notification
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        title: `Offer Sent to ${newOffer.sellerName}`,
        message: `Your ₹${newOffer.offeredPrice} offer on ${newOffer.bookTitle} was submitted.`,
        timestamp: 'Just now',
        type: 'offer',
        read: false
      },
      ...prev
    ]);
  };

  const handleUpdateOfferStatus = (offerId: string, status: Offer['status']) => {
    setOffers(prev => prev.map(o => o.id === offerId ? { ...o, status } : o));
    showToast('info', `Offer ${status === 'accepted' ? 'Accepted' : 'Declined'}`);
  };

  const handleOpenSellerProfile = (seller: SellerInfo) => {
    setViewingSeller(seller);
    setIsSellerProfileOpen(true);
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleSelectCategory = (category: BookCategory) => {
    setSearchQuery(category);
    setActiveTab('marketplace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPopularTag = (tag: string) => {
    setSearchQuery(tag);
    setActiveTab('aimatch');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    setActiveTab('marketplace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filtered views
  const myListings = books.filter(b => b.seller.id === CURRENT_USER.id);
  const savedBooks = books.filter(b => savedBookIds.includes(b.id));
  const recommendedBooks = books.filter(b => b.seller.id !== CURRENT_USER.id).slice(0, 6);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      
      {/* Sticky Header Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSellModal={handleOpenSellModal}
        onSearchSubmit={handleSearchSubmit}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        currentUser={CURRENT_USER}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        onOpenProfileModal={() => handleOpenSellerProfile(CURRENT_USER)}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div>
            {/* 1. Hero / Search matching screenshot */}
            <HeroSection
              onSearch={handleSearchSubmit}
              onOpenSellModal={handleOpenSellModal}
              onExploreMarketplace={() => { setActiveTab('marketplace'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              onSelectPopularTag={handleSelectPopularTag}
            />

            {/* 2. How Campus Market Works */}
            <HowItWorks
              onGetStarted={() => { setActiveTab('marketplace'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            />

            {/* 3. Featured Books Grid */}
            <FeaturedBooks
              books={books}
              savedBookIds={savedBookIds}
              onToggleSave={handleToggleSave}
              onSelectBook={handleSelectBook}
              onViewAll={() => { setActiveTab('marketplace'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            />

            {/* 4. AI Matching Interactive Demo */}
            <div className="py-4 bg-slate-50/50 dark:bg-slate-950">
              <AIMatchStudio
                books={books}
                initialQuery="Data Structures book for 2nd year CSE"
                savedBookIds={savedBookIds}
                onToggleSave={handleToggleSave}
                onSelectBook={handleSelectBook}
                onContactSeller={handleContactSeller}
              />
            </div>

            {/* 5. Popular Categories */}
            <CategoriesSection
              onSelectCategory={handleSelectCategory}
            />

            {/* 6. Student Benefits */}
            <StudentBenefits />

            {/* 7. Testimonials */}
            <TestimonialsSection />
          </div>
        )}

        {activeTab === 'marketplace' && (
          <MarketplaceView
            books={books}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            savedBookIds={savedBookIds}
            onToggleSave={handleToggleSave}
            onSelectBook={handleSelectBook}
            onContactSeller={handleContactSeller}
            onOpenSellModal={handleOpenSellModal}
          />
        )}

        {activeTab === 'aimatch' && (
          <AIMatchStudio
            books={books}
            initialQuery={searchQuery}
            savedBookIds={savedBookIds}
            onToggleSave={handleToggleSave}
            onSelectBook={handleSelectBook}
            onContactSeller={handleContactSeller}
          />
        )}

        {activeTab === 'dashboard' && (
          <StudentDashboard
            currentUser={CURRENT_USER}
            myListings={myListings}
            savedBooks={savedBooks}
            offers={offers}
            onOpenSellModal={handleOpenSellModal}
            onEditListing={handleEditBook}
            onDeleteListing={handleDeleteListing}
            onUpdateOfferStatus={handleUpdateOfferStatus}
            onSelectBook={handleSelectBook}
            onContactSeller={handleContactSeller}
            recommendedBooks={recommendedBooks}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={setActiveTab}
        onSelectCategory={handleSelectCategory}
      />

      {/* Global Modals */}
      <SellBookModal
        isOpen={isSellModalOpen}
        onClose={() => setIsSellModalOpen(false)}
        currentUser={CURRENT_USER}
        onAddListing={handleSaveListing}
        editingBook={editingBook}
      />

      <BookDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        book={selectedBook}
        isSaved={selectedBook ? savedBookIds.includes(selectedBook.id) : false}
        onToggleSave={handleToggleSave}
        onContactSeller={handleContactSeller}
        onMakeOffer={handleMakeOffer}
        onSelectSimilarBook={handleSelectBook}
        allBooks={books}
        onOpenSellerProfile={handleOpenSellerProfile}
      />

      <ChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        book={chattingBook}
        currentUser={CURRENT_USER}
        onMakeOffer={handleMakeOffer}
      />

      <MakeOfferModal
        isOpen={isOfferOpen}
        onClose={() => setIsOfferOpen(false)}
        book={offeringBook}
        currentUser={CURRENT_USER}
        onSubmitOffer={handleSubmitOffer}
      />

      <SellerProfileModal
        isOpen={isSellerProfileOpen}
        onClose={() => setIsSellerProfileOpen(false)}
        seller={viewingSeller}
        sellerBooks={books.filter(b => b.seller.id === viewingSeller?.id)}
        onSelectBook={handleSelectBook}
      />

      {/* Global Toast Container */}
      <Toast toasts={toasts} onDismiss={handleDismissToast} />

    </div>
  );
}

export default App;
