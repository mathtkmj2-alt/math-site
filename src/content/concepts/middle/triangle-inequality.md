---
title: 삼각형의 세 변의 길이 사이의 관계
level: middle
grade: 중1
category: 기본 도형
summary: 삼각형에서 한 각과 마주 보는 변을 대변, 한 변과 마주 보는 각을 대각이라고 합니다. 삼각형의 두 변의 길이의 합은 나머지 한 변의 길이보다 큽니다.
formula: 'a + b > c,\ \ b + c > a,\ \ c + a > b'
formulas:
  - name: 삼각형의 세 변의 길이 사이의 관계
    tex: 'a + b > c,\ \ b + c > a,\ \ c + a > b'
    note: '$\triangle ABC$에서 $\overline{BC} = a$, $\overline{CA} = b$, $\overline{AB} = c$'
  - name: 세 길이로 삼각형이 만들어질 조건
    tex: '\begin{aligned}&(\text{가장 긴 변의 길이}) \\ &< (\text{나머지 두 변의 길이의 합})\end{aligned}'
points:
  - '**삼각형 ABC**: 세 점 A, B, C를 꼭짓점으로 하는 삼각형. 기호 $\triangle ABC$'
  - '**대변**: 한 각과 마주 보는 변. $\angle A$의 대변은 $\overline{BC}$, $\angle B$의 대변은 $\overline{CA}$, $\angle C$의 대변은 $\overline{AB}$'
  - '**대각**: 한 변과 마주 보는 각. $\overline{BC}$의 대각은 $\angle A$, $\overline{CA}$의 대각은 $\angle B$, $\overline{AB}$의 대각은 $\angle C$'
  - '변의 길이는 대각의 이름을 소문자로 씀: $\overline{BC} = a$, $\overline{CA} = b$, $\overline{AB} = c$'
  - '세 변 $\overline{AB}$, $\overline{BC}$, $\overline{CA}$와 세 각 $\angle A$, $\angle B$, $\angle C$를 **삼각형의 6요소**라 함'
order: 216
figure: |
  caption △ABC의 대변과 대각
  size 260 190
  point B 0 0 sw
  point C 6 0 se
  point A 2 3.5 n
  poly A-B-C
  label B-C "a"
  label C-A "b"
  label A-B "c"
  angle B A C 1
prerequisites: [middle/distance-midpoint]
---

## 왜 그럴까?

```figure
caption B에서 C로 가는 두 길: 곧장(선분 BC), A를 거쳐서(점선)
size 260 190
point B 0 0 sw
point C 6 0 se
point A 2 3.5 n
seg B-C
dash B-A A-C
label B-C "a"
label C-A "b"
label A-B "c"
```

두 점 사이를 잇는 선 중 가장 짧은 것은 선분입니다. 점 B에서 점 C까지 곧장 가는 길이 $a$이고, 점 A를 거쳐 가는 길이 $c + b$이므로

$$
a < b + c
$$

입니다. 같은 방법으로 $b < c + a$, $c < a + b$입니다.

세 길이가 주어졌을 때, 가장 긴 변이 나머지 두 변의 합보다 작으면 나머지 두 부등식은 저절로 성립합니다(가장 긴 변보다 짧은 변은 다른 두 변의 합보다 당연히 짧기 때문입니다). 그래서 가장 긴 변 하나만 확인하면 됩니다. 예를 들어 4, 5, 10은 $10 > 4 + 5$이므로 삼각형이 될 수 없습니다.
