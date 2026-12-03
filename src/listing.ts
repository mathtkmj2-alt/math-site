import { getCollection, type CollectionEntry } from 'astro:content';
import { gradeLabel, termOf, type Level } from './levels';

export type Entry = { c: CollectionEntry<'concepts'>; grade: string; term: 1 | 2 | null; category: string; order: number };

// 각 개념의 기본 위치 + 다른 학기에 함께 보일 위치(also), order 순
export async function getEntries(level: Level): Promise<Entry[]> {
  const items = await getCollection('concepts', c => c.data.level === level);
  return items.flatMap(c => [
    { c, grade: c.data.grade, term: termOf(level, c.data.category, c.data.term), category: c.data.category, order: c.data.order },
    ...c.data.also.map(a => ({ c, grade: a.grade, term: a.term, category: a.category, order: a.order })),
  ]).sort((a, b) => a.order - b.order);
}

// 학년(과목)·학기 묶음 → 단원 묶음
export function toBlocks(entries: Entry[]) {
  return Object.values(Object.groupBy(entries, e => `${e.grade}|${e.term ?? ''}`)).map(list => {
    const { grade, term } = list![0];
    const units = Object.values(Object.groupBy(list!, e => e.category)).map(us => ({ category: us![0].category, list: us!.map(e => e.c) }));
    return { grade, term, label: `${gradeLabel(grade)}${term ? ` ${term}학기` : ''}`, units };
  });
}
