type ViewsBySlug = Record<string, number>;

const viewsCache = new Map<string, Promise<{ views: number }>>();

let pendingBatch: { slugs: string[]; response: Promise<ViewsBySlug> } | null = null;

export function getViews(slug: string): Promise<{ views: number }> {
  const cachedViews = viewsCache.get(slug);

  if (cachedViews) return cachedViews;

  const views = requestViewsInBatch(slug);

  viewsCache.set(slug, views);
  views.catch(() => viewsCache.delete(slug));

  return views;
}

// 목록처럼 여러 글의 조회수를 동시에 요청하면 하나의 요청으로 묶어 보낸다.
async function requestViewsInBatch(slug: string) {
  if (!pendingBatch) {
    const slugs: string[] = [];

    pendingBatch = {
      slugs,
      response: new Promise<void>((resolve) => setTimeout(resolve, 0)).then(() => {
        pendingBatch = null;
        return fetchViews(slugs);
      }),
    };
  }

  pendingBatch.slugs.push(slug);

  const viewsBySlug = await pendingBatch.response;

  return { views: viewsBySlug[slug] ?? 0 };
}

async function fetchViews(slugs: string[]): Promise<ViewsBySlug> {
  const searchParams = new URLSearchParams({ slugs: slugs.join(',') });
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/views?${searchParams}`);

  if (!response.ok) {
    throw new Error('Failed to get views');
  }

  return await response.json();
}

export async function increaseViews(slug: string): Promise<{ views: number }> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/views?slug=${slug}`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error('Failed to increase view');
  }

  return await response.json();
}
