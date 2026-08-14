export type BookCondition = 'Like New' | 'Good' | 'Fair' | 'Acceptable' | 'Brand New';

export type BookCategory =
  | 'Computer Science'
  | 'Artificial Intelligence'
  | 'Data Science'
  | 'Electronics'
  | 'Mechanical'
  | 'Civil'
  | 'Mathematics'
  | 'Physics'
  | 'Chemistry'
  | 'Management';

export interface SellerInfo {
  id: string;
  name: string;
  avatar: string;
  college: string;
  campus: string;
  major: string;
  year: string;
  rating: number;
  completedExchanges: number;
  verified: boolean;
  responseTime?: string;
  joinedDate?: string;
}

export interface BookListing {
  id: string;
  title: string;
  author: string;
  isbn?: string;
  edition?: string;
  subject: string;
  category: BookCategory;
  courseYear: '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | 'Postgraduate' | 'General';
  semester?: string;
  condition: BookCondition;
  price: number;
  originalPrice: number;
  currency: string;
  campus: string;
  seller: SellerInfo;
  description: string;
  tags: string[];
  imageUrl: string;
  status: 'active' | 'sold' | 'pending';
  createdAt?: string;
  isFeatured?: boolean;
  views: number;
  saves: number;
  additionalNotes?: string;
  matchScore?: number;
  matchReasons?: string[];
}

export interface Offer {
  id: string;
  bookId: string;
  bookTitle: string;
  bookImage: string;
  buyerId: string;
  buyerName: string;
  buyerAvatar: string;
  buyerCollege: string;
  sellerId: string;
  sellerName: string;
  offeredPrice: number;
  originalPrice: number;
  message: string;
  status: 'pending' | 'accepted' | 'declined' | 'countered';
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  recipientId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
  bookId?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'match' | 'offer' | 'message' | 'system';
  read: boolean;
  actionUrl?: string;
}

export interface StudentReview {
  id: string;
  reviewerName: string;
  reviewerAvatar: string;
  reviewerCollege: string;
  rating: number;
  comment: string;
  date: string;
  bookTitle: string;
}

export interface CategoryInfo {
  id: BookCategory;
  name: string;
  iconName: string;
  count: number;
  color: string;
  bgLight: string;
  description: string;
}

export interface AIMatchQuery {
  rawQuery: string;
  extractedKeywords: string[];
  detectedSubject?: string;
  detectedYear?: string;
  maxBudget?: number;
  conditionPreference?: string;
  campusPreference?: string;
}

export interface MatchResult {
  book: BookListing;
  score: number;
  matchedKeywords: string[];
  reason: string;
}
