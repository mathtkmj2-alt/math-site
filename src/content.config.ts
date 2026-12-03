import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const concepts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/concepts' }),
  schema: z.object({
    title: z.string(),
    level: z.enum(['elementary', 'middle', 'high']),
    grade: z.string(),            // 예: "초5", "중3", "수학I"
    category: z.string(),         // 예: "도형", "방정식", "수열"
    summary: z.string(),          // 검색 결과·목록에 보일 한 줄 설명
    formula: z.string(),          // 대표 공식 (LaTeX)
    order: z.number().default(0),
    prerequisites: z.array(z.string()).default([]), // 선행 개념 id
  }),
});

export const collections = { concepts };
