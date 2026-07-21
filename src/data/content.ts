import { getCollection, type CollectionEntry } from 'astro:content';
import {
  resourceTypeChipLabels,
  tutorialCategoryMeta,
  tutorialCategoryOrder,
  tutorialCategoryLabels,
  tutorialContentTypeLabels,
  tutorialEvidenceLabels,
  tutorialFreshnessLabels,
  tutorialLevelLabels,
  tutorialSeriesMeta,
  type CourseItem,
  type ResourceItem,
  type TutorialItem,
} from './site';

export type TutorialEntry = CollectionEntry<'tutorials'>;
export type CourseEntry = CollectionEntry<'courses'>;
export type ResourceEntry = CollectionEntry<'resources'>;

const courseStatusOrder = {
  即将上线: 0,
} as const;

export function compareTutorialItems(a: TutorialItem, b: TutorialItem) {
  if (a.series && b.series && a.series === b.series && a.seriesOrder && b.seriesOrder) {
    return a.seriesOrder - b.seriesOrder;
  }

  return b.publishedAt.getTime() - a.publishedAt.getTime();
}

export async function getTutorialEntries() {
  const entries = await getCollection('tutorials');
  return entries
    .filter((entry) => !entry.data.draft && entry.data.privacyReviewed)
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getCourseEntries() {
  const entries = await getCollection('courses');
  return entries.filter((entry) => !entry.data.draft).sort(
    (a, b) =>
      courseStatusOrder[a.data.status] - courseStatusOrder[b.data.status] ||
      a.data.title.localeCompare(b.data.title, 'zh-CN')
  );
}

export async function getResourceEntries() {
  const entries = await getCollection('resources');
  return entries
    .filter((entry) => entry.data.status === 'full')
    .sort((a, b) => a.data.sortOrder - b.data.sortOrder);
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
    contentType: entry.data.contentType,
    contentTypeLabel: tutorialContentTypeLabels[entry.data.contentType],
    level: entry.data.level,
    levelLabel: tutorialLevelLabels[entry.data.level],
    pillar: entry.data.pillar,
    readTime: entry.data.readTime,
    publishedAt: entry.data.publishedAt,
    updatedAt: entry.data.updatedAt,
    tags: entry.data.tags,
    relatedArticles: entry.data.relatedArticles,
    relatedResources: entry.data.relatedResources,
    evidenceType: entry.data.evidenceType,
    evidenceLabel: tutorialEvidenceLabels[entry.data.evidenceType],
    freshness: entry.data.freshness,
    freshnessLabel: tutorialFreshnessLabels[entry.data.freshness],
    featured: entry.data.featured,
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
    href: entry.data.status === 'full' ? `/resources/${entry.id}/` : `/resources#${entry.id}`,
  };
}

export async function getTutorialLibraryGroups() {
  const items = (await getTutorialEntries()).map(toTutorialItem);
  return tutorialCategoryOrder
    .map((category) => ({
      key: category,
      label: tutorialCategoryLabels[category],
      title: tutorialCategoryMeta[category].title,
      description: tutorialCategoryMeta[category].description,
      items: items.filter((item) => item.category === category).sort(compareTutorialItems),
    }))
    .filter((group) => group.items.length > 0);
}

export async function getHomeTutorialHighlights(limitPerSeries = 3) {
  const items = (await getTutorialEntries()).map(toTutorialItem);
  const categoryFirst = tutorialCategoryOrder
    .map((category) => items.find((item) => item.category === category && item.featured))
    .filter((item): item is TutorialItem => Boolean(item));
  const remaining = items.filter(
    (item) => item.featured && !categoryFirst.some((selected) => selected.slug === item.slug)
  );
  return [...categoryFirst, ...remaining].slice(0, Math.max(8, limitPerSeries));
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

  const related = current.relatedArticles
    .map((slug) => items.find((item) => item.slug === slug))
    .filter((item): item is TutorialItem => Boolean(item));

  if (related.length < limit && current.series) {
    const seriesItems = items.filter((item) => item.series === current.series).sort(compareTutorialItems);
    const currentIndex = seriesItems.findIndex((item) => item.slug === currentSlug);
    const seriesNeighbors = [
      currentIndex > 0 ? seriesItems[currentIndex - 1] : null,
      currentIndex < seriesItems.length - 1 ? seriesItems[currentIndex + 1] : null,
    ].filter((item): item is TutorialItem => Boolean(item));

    related.push(...seriesNeighbors);
  }

  if (related.length < limit) {
    const pillarFallback = items
      .filter(
        (item) =>
          item.slug !== currentSlug &&
          item.pillar === current.pillar &&
          !related.some((relatedItem) => relatedItem.slug === item.slug)
      )
      .sort(compareTutorialItems);

    related.push(...pillarFallback);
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
