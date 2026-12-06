/** Theme-only interface copy that core i18n does not carry. Content strings stay in @blog/core/i18n. */
import type { Locale } from '@blog/core/i18n';
import type { Post } from '@blog/core/posts';

const COPY = {
  vi: {
    skip: 'Bỏ qua tới nội dung',
    tagline: 'Sổ ghi hằng ngày về lập trình, máy học và tiếng Anh.',
    mainNav: 'Chính',
    status: 'Trạng thái trang',
    'status.clock': 'Giờ TP.HCM',
    'status.notes': 'Số ghi chú',
    'status.last': 'Ghi chú mới nhất',
    news: 'Mới cập nhật',
    shelf: 'Kệ ghi chú gần đây',
    'shelf.prev': 'Ghi chú mới hơn',
    'shelf.next': 'Ghi chú cũ hơn',
    'today': 'Hôm nay',
    recent: 'Mới nhất',
    'status.since': 'Số ngày từ ghi chú gần nhất',
    'shelf.keys': '← → lật ghi chú',
    'shelf.swipe': 'Vuốt ngang để lật',
    'week.this': 'Cùng tuần',
    'week.now': 'Tuần này',
    'week.gap': '{from} – {to}: {n} tuần không có ghi chú',
    'today.empty': 'chưa có ghi chú, viết 10 phút nhé',
    'notes.all': 'Xem tất cả {n} ghi chú',
    'note.no': 'Ghi chú số {n}',
    'entry.no': '{type} số {n}',
    search: 'Tìm kiếm (Ctrl K)',
    'week.title': 'Tuần {from} – {to}',
    'week.count': '{n}/7 ngày có ghi chú',
    'week.empty': 'trống',
    'notes.lede': 'Mỗi ngày một ghi chú ngắn, xếp theo tuần. Ô trống là ngày chưa viết.',
    'about.numbers': 'Sổ tính đến hôm nay',
    'about.notes': 'ghi chú',
    'about.posts': 'bài viết',
    'about.since': 'bắt đầu ghi',
    colophon: 'Cách trang này được làm',
    'col.type': 'Kiểu chữ',
    'col.paper': 'Giấy và mực',
    'col.stack': 'Dựng bằng',
    'col.host': 'Chạy trên',
    'col.source': 'Mã nguồn',
  },
  en: {
    skip: 'Skip to content',
    tagline: 'A daily ledger of programming, machine learning and English study.',
    mainNav: 'Main',
    status: 'Site status',
    'status.clock': 'Ho Chi Minh City time',
    'status.notes': 'Notes written',
    'status.last': 'Latest note',
    news: "What's new",
    shelf: 'Shelf of recent notes',
    'shelf.prev': 'Newer note',
    'shelf.next': 'Older note',
    'today': 'Today',
    recent: 'Latest',
    'status.since': 'Days since the latest note',
    'shelf.keys': '← → flip notes',
    'shelf.swipe': 'Swipe to flip',
    'week.this': 'Same week',
    'week.now': 'This week',
    'week.gap': '{from} – {to}: {n} weeks without a note',
    'today.empty': 'no note yet, ten minutes is enough',
    'notes.all': 'See all {n} notes',
    'note.no': 'Note number {n}',
    'entry.no': '{type} number {n}',
    search: 'Search (Ctrl K)',
    'week.title': 'Week of {from} – {to}',
    'week.count': '{n} of 7 days written',
    'week.empty': 'empty',
    'notes.lede': 'One short note a day, laid out by week. An empty box is a day without one.',
    'about.numbers': 'The ledger so far',
    'about.notes': 'notes',
    'about.posts': 'posts',
    'about.since': 'first entry',
    colophon: 'Colophon',
    'col.type': 'Type',
    'col.paper': 'Paper and ink',
    'col.stack': 'Built with',
    'col.host': 'Hosted on',
    'col.source': 'Source',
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

const DAY = 86_400_000;

/** Monday 00:00 UTC of the week that holds `date`. */
function weekStart(date: Date): number {
  const day = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  return day - ((new Date(day).getUTCDay() + 6) % 7) * DAY;
}

export interface Week {
  start: Date;
  /** Seven days, Monday first; each holds the notes written that day. */
  days: { date: Date; posts: Post[] }[];
  written: number;
}

/** Notes grouped into Monday-first weeks, newest week first, keeping empty weeks between the first and last note. */
export function weeksOf(notes: Post[], until?: Date): Week[] {
  if (!notes.length) return [];
  const starts = notes.map((p) => weekStart(p.data.date));
  // Start at the week of `until` (the build date on the notes page), so missed weeks stay visible.
  const newest = Math.max(...starts, until ? weekStart(until) : -Infinity);
  const weeks: Week[] = [];
  for (let s = newest; s >= Math.min(...starts); s -= 7 * DAY) {
    const days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(s + i * DAY);
      return { date, posts: notes.filter((p) => weekStart(p.data.date) === s && p.data.date.getUTCDay() === date.getUTCDay()) };
    });
    weeks.push({ start: new Date(s), days, written: days.filter((d) => d.posts.length).length });
  }
  return weeks;
}

/** First sentence-ish of a Markdown body for a board card. */
export function excerpt(body: string | undefined, max = 140): string {
  const text = (body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, '')}…` : text;
}
