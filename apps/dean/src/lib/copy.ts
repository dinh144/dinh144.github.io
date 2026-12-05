/** Theme-only interface copy that core i18n does not carry. Content strings stay in @blog/core/i18n. */
import type { Locale } from '@blog/core/i18n';
import type { Post } from '@blog/core/posts';

const COPY = {
  vi: {
    skip: 'Bỏ qua tới nội dung',
    mainNav: 'Chính',
    status: 'Trạng thái trang',
    'status.clock': 'Giờ TP.HCM',
    'status.notes': 'Số ghi chú',
    'status.last': 'Ghi chú mới nhất',
    news: 'Mới cập nhật',
    shelf: 'Kệ ghi chú gần đây',
    'shelf.prev': 'Ghi chú mới hơn',
    'shelf.next': 'Ghi chú cũ hơn',
    'shelf.hint': 'Bấm mũi tên hoặc dùng phím ← →',
    'notes.all': 'Xem tất cả {n} ghi chú',
    'note.no': 'Ghi chú số {n}',
    search: 'Tìm kiếm (Ctrl K)',
  },
  en: {
    skip: 'Skip to content',
    mainNav: 'Main',
    status: 'Site status',
    'status.clock': 'Ho Chi Minh City time',
    'status.notes': 'Notes written',
    'status.last': 'Latest note',
    news: "What's new",
    shelf: 'Shelf of recent notes',
    'shelf.prev': 'Newer note',
    'shelf.next': 'Older note',
    'shelf.hint': 'Use the arrows or the ← → keys',
    'notes.all': 'See all {n} notes',
    'note.no': 'Note number {n}',
    search: 'Search (Ctrl K)',
  },
} as const;

export type CopyKey = keyof (typeof COPY)['vi'];

export function c(locale: Locale, key: CopyKey, vars: Record<string, string | number> = {}): string {
  return COPY[locale][key].replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

/** Note number by slug: 1 for the oldest note, counting up. */
export function noteNumbers(posts: Post[]): Map<string, number> {
  const notes = posts.filter((p) => p.data.type === 'note').sort((a, b) => +a.data.date - +b.data.date);
  return new Map(notes.map((p, i) => [p.slug, i + 1]));
}

/** Short ledger date: "05 Dec" in English, "05/12" in Vietnamese (its short month names are long). UTC like the rest of the site. */
export function stamp(date: Date, locale: Locale): string {
  const day = String(date.getUTCDate()).padStart(2, '0');
  if (locale === 'vi') return `${day}/${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
  return `${day} ${new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' }).format(date)}`;
}
