import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Upload, 
  BookOpen, 
  Check, 
  Tag, 
  DollarSign, 
  Layers, 
  Image as ImageIcon,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { BookListing, BookCategory, BookCondition, SellerInfo } from '../types';
import { generateAIDescription } from '../utils/aiEngine';
import { CATEGORIES_DATA, CAMPUS_LIST } from '../data/mockData';

interface SellBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: SellerInfo;
  onAddListing: (newBook: BookListing) => void;
  editingBook?: BookListing | null;
}

const PRESET_COVERS = [
  { label: 'CS / Coding Blue', url: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777f?auto=format&fit=crop&q=80&w=600' },
  { label: 'Python / Tech Dark', url: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=600' },
  { label: 'Engineering Purple', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600' },
  { label: 'Maths / Science Gold', url: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=600' },
  { label: 'AI & Data Modern', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600' }
];

export const SellBookModal: React.FC<SellBookModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onAddListing,
  editingBook
}) => {
  const [title, setTitle] = useState(editingBook?.title || '');
  const [author, setAuthor] = useState(editingBook?.author || '');
  const [isbn, setIsbn] = useState(editingBook?.isbn || '');
  const [subject, setSubject] = useState(editingBook?.subject || '');
  const [category, setCategory] = useState<BookCategory>(editingBook?.category || 'Computer Science');
  const [courseYear, setCourseYear] = useState<BookListing['courseYear']>(editingBook?.courseYear || '2nd Year');
  const [semester, setSemester] = useState(editingBook?.semester || 'Semester 3');
  const [condition, setCondition] = useState<BookCondition>(editingBook?.condition || 'Good');
  const [price, setPrice] = useState<string>(editingBook ? String(editingBook.price) : '350');
  const [originalPrice, setOriginalPrice] = useState<string>(editingBook ? String(editingBook.originalPrice) : '750');
  const [campus, setCampus] = useState(editingBook?.campus || currentUser.campus || 'NIET');
  const [notes, setNotes] = useState(editingBook?.additionalNotes || '');
  const [description, setDescription] = useState(editingBook?.description || '');
  const [tags, setTags] = useState<string[]>(editingBook?.tags || ['#CampusMarket', '#CSE']);
  const [customTagInput, setCustomTagInput] = useState('');
  const [imageUrl, setImageUrl] = useState(editingBook?.imageUrl || PRESET_COVERS[0].url);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [validationError, setValidationError] = useState('');

  if (!isOpen) return null;

  const handleGenerateWithAI = () => {
    if (!title.trim()) {
      setValidationError('Please enter at least a Book Title to generate description.');
      return;
    }
    setValidationError('');
    setIsGeneratingAI(true);

    setTimeout(() => {
      const generated = generateAIDescription({
        title,
        author,
        subject,
        condition,
        courseYear,
        semester,
        notes
      });
      setDescription(generated.description);
      setTags(generated.tags);
      setIsGeneratingAI(false);
    }, 650);
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && customTagInput.trim()) {
      e.preventDefault();
      const formatted = customTagInput.startsWith('#') ? customTagInput.trim() : `#${customTagInput.trim()}`;
      if (!tags.includes(formatted)) {
        setTags([...tags, formatted]);
      }
      setCustomTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setValidationError('Book Title is required.');
      return;
    }
    if (!price || Number(price) <= 0) {
      setValidationError('Please specify a valid price.');
      return;
    }

    const newListing: BookListing = {
      id: editingBook?.id || `book-${Date.now()}`,
      title: title.trim(),
      author: author.trim() || 'Standard Academic Author',
      isbn: isbn.trim() || undefined,
      subject: subject.trim() || category,
      category,
      courseYear,
      semester,
      condition,
      price: Number(price),
      originalPrice: Number(originalPrice) || Number(price) * 1.5,
      currency: '₹',
      campus,
      seller: currentUser,
      description: description.trim() || `${title} in ${condition} condition. Available for exchange at ${campus}.`,
      tags: tags.length > 0 ? tags : ['#Textbook', `#${category.replace(/\s+/g, '')}`],
      imageUrl,
      status: 'active',
      createdAt: editingBook?.createdAt || new Date().toISOString().split('T')[0],
      views: editingBook?.views || 1,
      saves: editingBook?.saves || 0,
      additionalNotes: notes.trim()
    };

    onAddListing(newListing);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-8 animate-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-indigo-50/50 to-purple-50/50 dark:from-indigo-950/20 dark:to-purple-950/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                {editingBook ? 'Edit Book Listing' : 'Sell a Textbook'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                List your textbook on Campus Market and reach verified campus buyers
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800 text-slate-500 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[78vh] overflow-y-auto">
          
          {validationError && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Book Image Selector */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 block">
              Book Cover Image
            </label>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <img
                src={imageUrl}
                alt="Cover Preview"
                className="w-24 h-32 object-cover rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm shrink-0"
              />

              <div className="space-y-2 flex-1 w-full">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                  Choose a preset cover template or paste image URL:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {PRESET_COVERS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setImageUrl(preset.url)}
                      className={`px-2.5 py-1.5 text-[11px] rounded-lg border text-left truncate transition-colors ${
                        imageUrl === preset.url
                          ? 'bg-indigo-50 dark:bg-indigo-950 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-bold'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Or paste custom image URL (https://...)"
                  className="w-full px-3 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Title & Author */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Book Title *
              </label>
              <input
                id="listing-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Data Structures and Algorithms in C"
                required
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Author(s)
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Reema Thareja / Mark Lutz"
                className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Subject & Category & ISBN */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as BookCategory)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
              >
                {CATEGORIES_DATA.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Subject / Topic
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. DSA, DBMS, Calculus"
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                ISBN (Optional)
              </label>
              <input
                type="text"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
                placeholder="e.g. 978-0199456147"
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
          </div>

          {/* Year & Condition & Campus */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Course / Year
              </label>
              <select
                value={courseYear}
                onChange={(e) => setCourseYear(e.target.value as any)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Postgraduate">Postgraduate</option>
                <option value="General">General / All Years</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Book Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as BookCondition)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
              >
                <option value="Brand New">Brand New (Unopened)</option>
                <option value="Like New">Like New (No notes)</option>
                <option value="Good">Good (Minor highlight)</option>
                <option value="Fair">Fair (Readable, annotations)</option>
                <option value="Acceptable">Acceptable (Heavy wear)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Campus Location
              </label>
              <select
                value={campus}
                onChange={(e) => setCampus(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
              >
                {CAMPUS_LIST.filter(c => c !== 'All Campuses').map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Pricing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Your Selling Price (₹) *
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="350"
                  required
                  className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-bold"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
                Original MRP / Print Price (₹)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  placeholder="750"
                  className="w-full pl-8 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">
              Additional Notes / Hand-off Location
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Can meet at Central Library or C-Block cafeteria between 2 PM and 5 PM"
              className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
            />
          </div>

          {/* AI Description & Tags Generator Section */}
          <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-indigo-950 dark:text-indigo-200 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  AI Listing Description &amp; Tag Generator
                </span>
                <p className="text-[11px] text-indigo-700/80 dark:text-indigo-300/80">
                  Click below to generate a student-focused description &amp; smart syllabus tags
                </p>
              </div>

              <button
                id="generate-ai-description-btn"
                type="button"
                onClick={handleGenerateWithAI}
                disabled={isGeneratingAI}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-indigo-500/20 cursor-pointer active:scale-95 transition-all disabled:opacity-70"
              >
                {isGeneratingAI ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate with AI
                  </>
                )}
              </button>
            </div>

            {/* Description Textarea */}
            <div>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Click 'Generate with AI' or write your own custom textbook description..."
                className="w-full p-3 text-xs rounded-xl bg-white dark:bg-slate-900 border border-indigo-200/70 dark:border-indigo-800 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            {/* Keyword Tags */}
            <div>
              <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300 block mb-1.5">
                AI Keyword Tags ({tags.length})
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[11px] font-semibold flex items-center gap-1"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="text-slate-400 hover:text-rose-500 ml-0.5 text-xs"
                    >
                      ×
                    </button>
                  </span>
                ))}

                <input
                  type="text"
                  value={customTagInput}
                  onChange={(e) => setCustomTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                  placeholder="+ Add tag (Press Enter)"
                  className="px-2.5 py-1 text-[11px] rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Submit Actions */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>

            <button
              id="submit-book-listing-btn"
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-600/25 transition-all cursor-pointer flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              {editingBook ? 'Save Changes' : 'Publish Listing'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
