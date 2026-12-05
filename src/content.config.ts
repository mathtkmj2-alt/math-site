import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const concepts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/concepts' }),
  schema: z.object({
    title: z.string(),
    level: z.enum(['elementary', 'middle', 'high']),
    grade: z.string(),            // 예: "초5", "중3", "대수"
    category: z.string(),         // 예: "도형", "방정식", "수열"
    summary: z.string(),          // 검색 결과·목록에 보일 한 줄 설명
    formula: z.string(),          // 핵심 공식 (LaTeX, 여러 개면 aligned로 모두)
    // 핵심 공식 목록: 이름 + 공식(+ 조건). 있으면 상자에서 formula 대신 이 목록을 보여 줌
    formulas: z.array(z.object({ name: z.string(), tex: z.string(), note: z.string().optional() })).default([]),
    points: z.array(z.string()).default([]), // 핵심 정리: 정의·조건·성질 한 줄씩 ($수식$, **굵게** 사용 가능)
    term: z.union([z.literal(1), z.literal(2)]).optional(), // 학기 (초등은 직접 지정, 중등은 단원으로 자동)
    order: z.number().default(0),
    // 여러 학기에 걸친 개념: 다른 학기 목록에도 함께 보이게 함
    also: z.array(z.object({ grade: z.string(), term: z.union([z.literal(1), z.literal(2)]), category: z.string(), order: z.number() })).default([]),
    figure: z.string().optional(), // 맨 위 상자에 넣을 도형 그림 (figure 문법)
    prerequisites: z.array(z.string()).default([]), // 선행 개념 id
  }),
});

export const collections = { concepts };
