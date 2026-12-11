import { NextRequest, NextResponse } from 'next/server';

type Book = {
  id: string; title: string; authors: string[]; year?: number; cover?: string;
  source: string; sourceLabel: string; description?: string; subjects?: string[];
  isbn?: string; language?: string[]; access: 'download' | 'external' | 'preview' | 'unknown';
  accessLabel: string; actionUrl?: string; downloadUrl?: string; publisher?: string;
};

const clean = (s: unknown) => typeof s === 'string' ? s : '';

async function fetchJson(url: string) {
  const response = await fetch(url, { headers: { 'User-Agent': 'GlobalDigitalLibrary/0.1 (metadata search)' }, next: { revalidate: 3600 } });
  if (!response.ok) throw new Error(`Source returned ${response.status}`);
  return response.json();
}

async function searchOpenLibrary(q: string): Promise<Book[]> {
  const data = await fetchJson(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=12&fields=key,title,author_name,first_publish_year,cover_i,subject,isbn,publisher,language`);
  return (data.docs || []).map((d: any): Book => ({
    id: `ol:${d.key}`, title: clean(d.title) || '未命名书籍', authors: d.author_name || [], year: d.first_publish_year,
    cover: d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : undefined,
    source: 'openlibrary', sourceLabel: 'Open Library', subjects: (d.subject || []).slice(0, 4),
    isbn: d.isbn?.[0], publisher: d.publisher?.[0], language: d.language,
    access: 'external', accessLabel: '查看馆藏 / 原始来源', actionUrl: `https://openlibrary.org${d.key}`
  }));
}

async function searchGoogleBooks(q: string): Promise<Book[]> {
  const data = await fetchJson(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=12&printType=books`);
  return (data.items || []).map((item: any): Book => {
    const v = item.volumeInfo || {}; const sale = item.saleInfo || {}; const access = item.accessInfo || {};
    const image = v.imageLinks?.thumbnail?.replace('http://', 'https://');
    return {
      id: `gb:${item.id}`, title: clean(v.title) || '未命名书籍', authors: v.authors || [], year: Number((v.publishedDate || '').slice(0,4)) || undefined,
      cover: image, source: 'googlebooks', sourceLabel: 'Google Books', description: clean(v.description)?.replace(/<[^>]*>/g, '').slice(0, 320),
      isbn: v.industryIdentifiers?.[0]?.identifier, publisher: v.publisher, language: v.language ? [v.language] : [],
      access: access.viewability === 'ALL_PAGES' && access.pdf?.isAvailable ? 'external' : sale.saleability === 'FOR_SALE' ? 'external' : 'preview',
      accessLabel: sale.saleability === 'FOR_SALE' ? '前往正版购买' : '在线预览 / 官方页面',
      actionUrl: v.infoLink || item.selfLink, downloadUrl: undefined
    };
  });
}

async function searchGutendex(q: string): Promise<Book[]> {
  const data = await fetchJson(`https://gutendex.com/books/?search=${encodeURIComponent(q)}`);
  return (data.results || []).slice(0, 12).map((b: any): Book => {
    const formats = b.formats || {};
    const epub = formats['application/epub+zip'];
    const pdf = formats['application/pdf'];
    const download = epub || pdf;
    return {
      id: `pg:${b.id}`, title: clean(b.title) || '未命名书籍', authors: (b.authors || []).map((a: any) => a.name),
      cover: formats['image/jpeg'], source: 'gutenberg', sourceLabel: 'Project Gutenberg',
      subjects: (b.subjects || []).slice(0, 4), language: b.languages || [],
      access: download ? 'download' : 'external', accessLabel: download ? '公开资源 · 可获取' : '查看原始页面',
      actionUrl: `https://www.gutenberg.org/ebooks/${b.id}`, downloadUrl: download || undefined
    };
  });
}

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get('q') || '').trim();
  if (q.length < 2) return NextResponse.json({ books: [], error: '请输入至少两个字符。' }, { status: 400 });
  if (q.length > 120) return NextResponse.json({ books: [], error: '搜索词过长。' }, { status: 400 });
  const settled = await Promise.allSettled([searchOpenLibrary(q), searchGoogleBooks(q), searchGutendex(q)]);
  const books = settled.flatMap((r) => r.status === 'fulfilled' ? r.value : []);
  const failures = settled.filter((r) => r.status === 'rejected').length;
  const unique = new Map<string, Book>();
  for (const b of books) unique.set(b.id, b);
  return NextResponse.json({ books: Array.from(unique.values()), sourcesFailed: failures, sourceCount: 3, searchedAt: new Date().toISOString() });
}
