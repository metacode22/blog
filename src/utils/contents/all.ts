import { routes } from '@/src/constants/routes';
import { getBooks } from '@/src/utils/contents/book';
import { getLogs } from '@/src/utils/contents/log';
import { getPosts } from '@/src/utils/contents/post';

export function getAllContents() {
  const posts = getPosts().map((item) => ({ item, category: '개발', href: `${routes.posts.root}/${item.slug}` }));
  const books = getBooks().map((item) => ({ item, category: '읽은 책', href: `${routes.books.root}/${item.slug}` }));
  const logs = getLogs().map((item) => ({ item, category: '기록', href: `${routes.logs.root}/${item.slug}` }));

  return [...posts, ...books, ...logs].sort(
    (a, b) => new Date(b.item.meta.updatedAt).getTime() - new Date(a.item.meta.updatedAt).getTime(),
  );
}
