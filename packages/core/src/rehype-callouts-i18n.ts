/**
 * Localise the default callout titles rehype-callouts writes ("Tip", "Warning", ...) in Vietnamese posts.
 * A title the author wrote is kept: only a title equal to the type's default English name is replaced.
 */
import { localeOf } from './rehype-footnotes-i18n';

type Node = { type: string; value?: string; properties?: Record<string, unknown>; children?: Node[] };

const VI: Record<string, string> = {
  note: 'Ghi chú',
  abstract: 'Tóm tắt',
  summary: 'Tóm tắt',
  tldr: 'Tóm tắt',
  info: 'Thông tin',
  todo: 'Việc cần làm',
  tip: 'Mẹo',
  hint: 'Gợi ý',
  important: 'Quan trọng',
  success: 'Thành công',
  check: 'Đã kiểm tra',
  done: 'Xong',
  question: 'Câu hỏi',
  help: 'Trợ giúp',
  faq: 'Hỏi đáp',
  warning: 'Cảnh báo',
  attention: 'Chú ý',
  caution: 'Thận trọng',
  failure: 'Thất bại',
  missing: 'Còn thiếu',
  fail: 'Thất bại',
  danger: 'Nguy hiểm',
  error: 'Lỗi',
  bug: 'Lỗi',
  example: 'Ví dụ',
  quote: 'Trích dẫn',
  cite: 'Trích dẫn',
};

function walk(node: Node, type: string | undefined) {
  const props = node.properties ?? {};
  // rehype-callouts sets the raw 'data-callout' key rather than hast's dataCallout
  const own = props['data-callout'] ?? props.dataCallout;
  const here = typeof own === 'string' ? own.toLowerCase() : type;
  if (here && String(props.className ?? '').includes('callout-title-text')) {
    const text = node.children?.length === 1 ? node.children[0] : undefined;
    const english = here.charAt(0).toUpperCase() + here.slice(1);
    if (text?.type === 'text' && text.value === english && VI[here]) text.value = VI[here];
  }
  node.children?.forEach((child) => walk(child, here));
}

export function rehypeCalloutsI18n() {
  return (tree: Node, file: { path?: string; history?: string[] }) => {
    if (localeOf(file) === 'vi') walk(tree, undefined);
  };
}
