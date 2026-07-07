import { getCollection, type CollectionEntry } from 'astro:content';
import {
  resourceTypeChipLabels,
  tutorialCategoryLabels,
  tutorialSeriesMeta,
  tutorialSeriesOrder,
  type CourseItem,
  type ResourceItem,
  type TutorialSeries,
  type TutorialItem,
} from './site';

export type TutorialEntry = CollectionEntry<'tutorials'>;
export type CourseEntry = CollectionEntry<'courses'>;
export type ResourceEntry = CollectionEntry<'resources'>;

const courseStatusOrder = {
  即将上线: 0,
} as const;

const standaloneTutorialGroup = {
  label: '专题文章',
  title: '独立专题与补充阅读',
  description: 'Shopify 与增长策略文章继续放在这里',
};

export function compareTutorialItems(a: TutorialItem, b: TutorialItem) {
  if (a.series && b.series && a.series === b.series && a.seriesOrder && b.seriesOrder) {
    return a.seriesOrder - b.seriesOrder;
  }

  return b.publishedAt.getTime() - a.publishedAt.getTime();
}

export async function getTutorialEntries() {
  const entries = await getCollection('tutorials');
  return entries.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getCourseEntries() {
  const entries = await getCollection('courses');
  return entries.sort(
    (a, b) =>
      courseStatusOrder[a.data.status] - courseStatusOrder[b.data.status] ||
      a.data.title.localeCompare(b.data.title, 'zh-CN')
  );
}

export async function getResourceEntries() {
  const entries = await getCollection('resources');
  return entries.sort((a, b) => a.data.sortOrder - b.data.sortOrder);
}

export function toTutorialItem(entry: TutorialEntry): TutorialItem {
  return {
    slug: entry.id,
    title: entry.data.title,
    category: entry.data.category,
    categoryLabel: tutorialCategoryLabels[entry.data.category],
    series: entry.data.series,
    seriesLabel: entry.data.series ? tutorialSeriesMeta[entry.data.series].label : undefined,
    seriesOrder: entry.data.seriesOrder,
    seriesStepLabel:
      entry.data.series && entry.data.seriesOrder
        ? `${tutorialSeriesMeta[entry.data.series].shortLabel} · 第 ${entry.data.seriesOrder} 篇`
        : undefined,
    excerpt: entry.data.excerpt,
    readTime: entry.data.readTime,
    publishedAt: entry.data.publishedAt,
    tags: entry.data.tags,
    relatedResources: entry.data.relatedResources,
  };
}

export function toCourseItem(entry: CourseEntry): CourseItem {
  return {
    slug: entry.id,
    title: entry.data.title,
    summary: entry.data.summary,
    price: entry.data.price,
    status: entry.data.status,
    lessons: entry.data.lessons,
  };
}

export function toResourceItem(entry: ResourceEntry): ResourceItem {
  return {
    slug: entry.id,
    title: entry.data.title,
    type: entry.data.type,
    typeLabel: resourceTypeChipLabels[entry.data.type],
    description: entry.data.description,
    status: entry.data.status,
    statusBadge: entry.data.status === 'preview' ? '预览' : '完整版',
    statusLabel: entry.data.status === 'preview' ? '完整版即将开放' : undefined,
    relatedTutorials: entry.data.relatedTutorials,
    href: `/resources#${entry.id}`,
  };
}

export async function getTutorialLibraryGroups() {
  const items = (await getTutorialEntries()).map(toTutorialItem);
  const groups = tutorialSeriesOrder
    .map((series) => ({
      key: series,
      ...tutorialSeriesMeta[series],
      items: items.filter((item) => item.series === series).sort(compareTutorialItems),
    }))
    .filter((group) => group.items.length > 0);

  const standaloneItems = items
    .filter((item) => !item.series)
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

  if (standaloneItems.length > 0) {
    groups.push({
      key: 'standalone' as TutorialSeries | 'standalone',
      ...standaloneTutorialGroup,
      items: standaloneItems,
    });
  }

  return groups;
}

export async function getHomeTutorialHighlights(limitPerSeries = 3) {
  const items = (await getTutorialEntries()).map(toTutorialItem);
  const grouped = tutorialSeriesOrder.map((series) =>
    items.filter((item) => item.series === series).sort(compareTutorialItems).slice(0, limitPerSeries)
  );

  const highlights: TutorialItem[] = [];
  for (let index = 0; index < limitPerSeries; index += 1) {
    grouped.forEach((seriesItems) => {
      const candidate = seriesItems[index];
      if (candidate) {
        highlights.push(candidate);
      }
    });
  }

  if (highlights.length > 0) {
    return highlights;
  }

  return items.sort(compareTutorialItems).slice(0, 6);
}

export async function getTutorialSeriesContext(currentSlug: string) {
  const items = (await getTutorialEntries()).map(toTutorialItem);
  const current = items.find((item) => item.slug === currentSlug);

  if (!current?.series) {
    return null;
  }

  const seriesItems = items.filter((item) => item.series === current.series).sort(compareTutorialItems);
  const currentIndex = seriesItems.findIndex((item) => item.slug === currentSlug);

  if (currentIndex === -1) {
    return null;
  }

  return {
    meta: tutorialSeriesMeta[current.series],
    index: currentIndex,
    total: seriesItems.length,
    previous: currentIndex > 0 ? seriesItems[currentIndex - 1] : null,
    next: currentIndex < seriesItems.length - 1 ? seriesItems[currentIndex + 1] : null,
  };
}

export async function getRelatedTutorialItems(currentSlug: string, limit = 3) {
  const items = (await getTutorialEntries()).map(toTutorialItem);
  const current = items.find((item) => item.slug === currentSlug);

  if (!current) {
    return [];
  }

  const related: TutorialItem[] = [];

  if (current.series) {
    const seriesItems = items.filter((item) => item.series === current.series).sort(compareTutorialItems);
    const currentIndex = seriesItems.findIndex((item) => item.slug === currentSlug);
    const seriesNeighbors = [
      currentIndex > 0 ? seriesItems[currentIndex - 1] : null,
      currentIndex < seriesItems.length - 1 ? seriesItems[currentIndex + 1] : null,
    ].filter((item): item is TutorialItem => Boolean(item));

    related.push(...seriesNeighbors);
  }

  if (related.length < limit) {
    const categoryFallback = items
      .filter(
        (item) =>
          item.slug !== currentSlug &&
          item.category === current.category &&
          !related.some((relatedItem) => relatedItem.slug === item.slug)
      )
      .sort(compareTutorialItems);

    related.push(...categoryFallback);
  }

  return related.slice(0, limit);
}
