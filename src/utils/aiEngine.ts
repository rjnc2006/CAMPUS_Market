import { BookListing, MatchResult } from '../types';

/**
 * Intelligent client & heuristic AI matcher for Campus Market
 */

// Normalized keywords dictionary
const SUBJECT_KEYWORDS: Record<string, string[]> = {
  'Computer Science': ['dsa', 'data structures', 'algorithms', 'c++', 'c', 'python', 'java', 'programming', 'os', 'operating system', 'dbms', 'sql', 'database', 'networks', 'software', 'compiler', 'oops', 'cse', 'it', 'computer science'],
  'Artificial Intelligence': ['ai', 'artificial intelligence', 'machine learning', 'ml', 'deep learning', 'neural', 'nlp', 'computer vision', 'robotics', 'reinforcement learning', 'data science', 'analytics'],
  'Data Science': ['data science', 'statistics', 'pandas', 'numpy', 'big data', 'hadoop', 'spark', 'r programming', 'data mining', 'analytics', 'visualization'],
  'Electronics': ['ece', 'electronics', 'circuits', 'digital logic', 'vlsi', 'verilog', 'microprocessor', 'embedded', 'signals', 'analog', 'hardware', 'semiconductor', 'morris mano'],
  'Mechanical': ['mechanical', 'thermodynamics', 'fluid mechanics', 'cad', 'cam', 'som', 'strength of materials', 'automotive', 'kinematics', 'heat transfer'],
  'Civil': ['civil', 'structures', 'concrete', 'surveying', 'geotechnical', 'soil mechanics', 'fluid mechanics', 'hydrology', 'transportation'],
  'Mathematics': ['maths', 'mathematics', 'calculus', 'linear algebra', 'matrices', 'discrete math', 'differential equations', 'fourier', 'statistics', 'probability', 'bs grewal', 'kreyszig'],
  'Physics': ['physics', 'quantum', 'optics', 'electromagnetism', 'mechanics', 'thermodynamics', 'modern physics', 'solid state'],
  'Chemistry': ['chemistry', 'organic', 'inorganic', 'polymer', 'physical chemistry', 'spectroscopy', 'environmental'],
  'Management': ['management', 'mba', 'marketing', 'finance', 'accounting', 'hr', 'economics', 'business', 'strategy', 'supply chain']
};

export function extractKeywordsFromQuery(rawQuery: string): {
  keywords: string[];
  detectedYear?: string;
  detectedSubject?: string;
  maxBudget?: number;
  isAffordableIntent: boolean;
} {
  const queryLower = rawQuery.toLowerCase();
  const tokens = queryLower.replace(/[^\w\s#+]/g, ' ').split(/\s+/).filter(t => t.length > 1);

  // Stop words
  const stopWords = new Set(['need', 'want', 'looking', 'for', 'book', 'textbook', 'an', 'a', 'the', 'in', 'and', 'with', 'of', 'to', 'some', 'please', 'find', 'me', 'good', 'my', 'can', 'get', 'any']);
  
  const extractedKeywords = new Set<string>();

  // Detect Year
  let detectedYear: string | undefined;
  if (/1st\s*year|first\s*year|freshman|sem\s*1|sem\s*2/i.test(queryLower)) {
    detectedYear = '1st Year';
    extractedKeywords.add('1st Year');
  } else if (/2nd\s*year|second\s*year|sophomore|sem\s*3|sem\s*4/i.test(queryLower)) {
    detectedYear = '2nd Year';
    extractedKeywords.add('2nd Year');
  } else if (/3rd\s*year|third\s*year|junior|sem\s*5|sem\s*6/i.test(queryLower)) {
    detectedYear = '3rd Year';
    extractedKeywords.add('3rd Year');
  } else if (/4th\s*year|fourth\s*year|final\s*year|senior|sem\s*7|sem\s*8/i.test(queryLower)) {
    detectedYear = '4th Year';
    extractedKeywords.add('4th Year');
  }

  // Detect Budget
  let maxBudget: number | undefined;
  const budgetMatch = queryLower.match(/(?:under|below|less\s+than|budget\s+of|max|within|₹|\$)\s*(\d+)/i);
  if (budgetMatch && budgetMatch[1]) {
    maxBudget = parseInt(budgetMatch[1], 10);
  }

  const isAffordableIntent = /cheap|affordable|budget|inexpensive|low\s*cost|discount/i.test(queryLower);
  if (isAffordableIntent) {
    extractedKeywords.add('Affordable');
  }

  // Detect Subjects & Specific Tech
  if (/data\s*structures|dsa/i.test(queryLower)) {
    extractedKeywords.add('Data Structures');
    extractedKeywords.add('DSA');
  }
  if (/algorithms/i.test(queryLower)) {
    extractedKeywords.add('Algorithms');
  }
  if (/\bpython\b/i.test(queryLower)) {
    extractedKeywords.add('Python');
    extractedKeywords.add('Programming');
  }
  if (/\b(?:c\+\+|cpp|c\s+programming)\b/i.test(queryLower)) {
    extractedKeywords.add('C++');
    extractedKeywords.add('Programming');
  }
  if (/\b(?:java|oops)\b/i.test(queryLower)) {
    extractedKeywords.add('Java');
    extractedKeywords.add('OOP');
  }
  if (/operating\s*systems?|\bos\b/i.test(queryLower)) {
    extractedKeywords.add('Operating Systems');
    extractedKeywords.add('OS');
  }
  if (/database|dbms|sql/i.test(queryLower)) {
    extractedKeywords.add('Database Systems');
    extractedKeywords.add('DBMS');
  }
  if (/machine\s*learning|\bml\b|artificial\s*intelligence|\bai\b/i.test(queryLower)) {
    extractedKeywords.add('Machine Learning');
    extractedKeywords.add('AI');
  }
  if (/cse|computer\s*science/i.test(queryLower)) {
    extractedKeywords.add('CSE');
  }
  if (/ece|electronics/i.test(queryLower)) {
    extractedKeywords.add('ECE');
    extractedKeywords.add('Electronics');
  }
  if (/maths?|mathematics|calculus|matrices/i.test(queryLower)) {
    extractedKeywords.add('Mathematics');
  }

  // Add individual meaningful tokens
  tokens.forEach(tok => {
    if (!stopWords.has(tok) && tok.length >= 3 && !/^\d+$/.test(tok)) {
      const cap = tok.charAt(0).toUpperCase() + tok.slice(1);
      extractedKeywords.add(cap);
    }
  });

  return {
    keywords: Array.from(extractedKeywords),
    detectedYear,
    maxBudget,
    isAffordableIntent
  };
}

export function calculateAIMatch(query: string, book: BookListing): MatchResult {
  if (!query.trim()) {
    return {
      book,
      score: 85,
      matchedKeywords: [book.category, book.courseYear],
      reason: `Matches current syllabus recommendations for ${book.courseYear} ${book.category}.`
    };
  }

  const { keywords, detectedYear, maxBudget, isAffordableIntent } = extractKeywordsFromQuery(query);
  const qLower = query.toLowerCase();
  
  let score = 40; // Base score
  const matchedKeywords: string[] = [];
  const reasons: string[] = [];

  const bookSearchCorpus = [
    book.title,
    book.author,
    book.subject,
    book.category,
    book.courseYear,
    book.description,
    book.campus,
    ...(book.tags || [])
  ].join(' ').toLowerCase();

  // Keyword check
  keywords.forEach(kw => {
    const kwClean = kw.toLowerCase().replace('#', '');
    if (bookSearchCorpus.includes(kwClean)) {
      matchedKeywords.push(kw);
      score += 12;
    }
  });

  // Direct title match
  if (qLower.split(' ').some(word => word.length > 3 && book.title.toLowerCase().includes(word))) {
    score += 15;
  }

  // Subject match
  if (qLower.includes(book.subject.toLowerCase()) || qLower.includes(book.category.toLowerCase())) {
    score += 15;
    reasons.push(book.subject);
  }

  // Course year match
  if (detectedYear && (book.courseYear === detectedYear || book.courseYear === 'General')) {
    score += 15;
    reasons.push(detectedYear);
    matchedKeywords.push(detectedYear);
  }

  // Budget & Affordability
  if (maxBudget) {
    if (book.price <= maxBudget) {
      score += 12;
      reasons.push(`Under ₹${maxBudget} budget`);
    } else {
      score -= 15;
    }
  } else if (isAffordableIntent && book.price <= 450) {
    score += 10;
    reasons.push('Student-friendly price');
  }

  // Condition boost
  if (book.condition === 'Like New' || book.condition === 'Brand New') {
    score += 5;
  }

  // Clamp score between 45% and 99%
  const finalScore = Math.min(99, Math.max(45, Math.round(score)));

  // Craft dynamic explanation sentence
  let reasonText = '';
  if (matchedKeywords.length >= 2) {
    const topKeywords = matchedKeywords.slice(0, 3).map(k => k.replace('#', ''));
    reasonText = `Matches your ${topKeywords.join(' + ')} requirements.`;
  } else if (reasons.length > 0) {
    reasonText = `High relevance for ${reasons.join(', ')}.`;
  } else {
    reasonText = `Relevant textbook for ${book.subject} curriculum.`;
  }

  return {
    book: {
      ...book,
      matchScore: finalScore,
      matchReasons: [reasonText]
    },
    score: finalScore,
    matchedKeywords,
    reason: reasonText
  };
}

export function generateAIDescription(input: {
  title: string;
  author?: string;
  subject?: string;
  condition: string;
  courseYear?: string;
  semester?: string;
  notes?: string;
}): { description: string; tags: string[] } {
  const { title, author, subject, condition, courseYear, semester, notes } = input;
  
  const titleClean = title.trim() || 'Textbook';
  const authorClean = author ? ` by ${author.trim()}` : '';
  const subjClean = subject ? subject.trim() : 'coursework';
  const yearClean = courseYear && courseYear !== 'General' ? ` for ${courseYear} students` : '';
  const semClean = semester ? ` (${semester})` : '';

  let conditionSentence = '';
  switch (condition) {
    case 'Brand New':
      conditionSentence = 'The book is in pristine brand-new condition, unread with intact binding and no markings.';
      break;
    case 'Like New':
      conditionSentence = 'The copy is in exceptional like-new condition with crisp pages, no dog-ears, and clean margins.';
      break;
    case 'Good':
      conditionSentence = 'The book is in good condition with minor highlighting and solid binding, perfectly suited for semester prep and exams.';
      break;
    case 'Fair':
      conditionSentence = 'Well-read copy with usual shelf wear and pencil annotations, but 100% complete and legible throughout.';
      break;
    default:
      conditionSentence = 'Complete and readable copy in good student condition.';
  }

  const extraNotesSentence = notes && notes.trim()
    ? ` Additional seller notes: ${notes.trim()}.`
    : ' Quick campus hand-off available at library or student center.';

  const description = `Standard ${subjClean} reference textbook "${titleClean}"${authorClean}${yearClean}${semClean}. ${conditionSentence} Ideal for university syllabus coverage, lecture reference, and competitive test preparation.${extraNotesSentence}`;

  // Generate intelligent tags
  const tagsSet = new Set<string>();

  // Extract words from title
  const words = title.replace(/[^\w\s]/g, '').split(/\s+/);
  words.forEach(w => {
    if (w.length > 2 && !['and', 'for', 'the', 'with', 'using', 'from', 'into'].includes(w.toLowerCase())) {
      tagsSet.add(`#${w.charAt(0).toUpperCase() + w.slice(1)}`);
    }
  });

  if (subject) {
    subject.split(/[\s,&]+/).forEach(s => {
      if (s.length > 2) tagsSet.add(`#${s.charAt(0).toUpperCase() + s.slice(1)}`);
    });
  }

  if (courseYear && courseYear !== 'General') {
    tagsSet.add(`#${courseYear.replace(/\s+/g, '')}`);
  }

  // Common tags
  if (/c\+\+|dsa|data\s*structure/i.test(title + ' ' + subject)) {
    tagsSet.add('#DSA');
    tagsSet.add('#DataStructures');
    tagsSet.add('#Algorithms');
    tagsSet.add('#CSE');
    tagsSet.add('#Engineering');
  } else if (/python/i.test(title + ' ' + subject)) {
    tagsSet.add('#Python');
    tagsSet.add('#Programming');
    tagsSet.add('#CSE');
  } else if (/os|operating\s*system/i.test(title + ' ' + subject)) {
    tagsSet.add('#OperatingSystem');
    tagsSet.add('#OS');
    tagsSet.add('#CSE');
  } else if (/math|calculus/i.test(title + ' ' + subject)) {
    tagsSet.add('#EngineeringMaths');
    tagsSet.add('#Calculus');
  } else {
    tagsSet.add('#CampusMarket');
    tagsSet.add('#TextbookExchange');
  }

  return {
    description,
    tags: Array.from(tagsSet).slice(0, 8)
  };
}
