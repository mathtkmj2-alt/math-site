---
title: 직각삼각형의 변의 길이
level: middle
grade: 중3
category: 삼각비
summary: 직각삼각형에서 한 예각의 크기와 한 변의 길이를 알면 삼각비를 이용하여 나머지 두 변의 길이를 구할 수 있습니다.
formula: '\begin{aligned}&a = c\cos B,\ b = c\sin B \\ &a = \frac{b}{\tan B},\ c = \frac{b}{\sin B} \\ &b = a\tan B,\ c = \frac{a}{\cos B}\end{aligned}'
formulas:
  - name: ∠B와 빗변 c를 알 때
    tex: 'a = c\cos B,\quad b = c\sin B'
  - name: ∠B와 높이 b를 알 때
    tex: 'a = \frac{b}{\tan B},\quad c = \frac{b}{\sin B}'
  - name: ∠B와 밑변 a를 알 때
    tex: 'b = a\tan B,\quad c = \frac{a}{\cos B}'
    note: '모두 $\angle C = 90^\circ$인 직각삼각형 $ABC$에서 $a = \overline{BC}$, $b = \overline{CA}$, $c = \overline{AB}$'
points:
  - '$\angle B$를 기준각으로 하면 $a$는 밑변, $b$는 높이, $c$는 빗변'
  - '주어진 각이 $30^\circ$, $45^\circ$, $60^\circ$가 아니면 [삼각비의 표](../trig-table/)의 값을 이용'
order: 605
figure: |
  point B 0 0 sw
  point C 8 0 se
  point A 8 6 ne
  poly A-B-C
  right B C A
  angle C B A 1
  label B-C "a"
  label C-A "b"
  label A-B "c"
prerequisites: [middle/trig-ratios, middle/trig-table]
---

## 개념

$\angle C = 90^\circ$인 직각삼각형 $ABC$에서 예각 $\angle B$의 크기와 한 변의 길이를 알면, 그 변이 들어 있는 삼각비의 식을 세워 나머지 두 변의 길이를 구합니다.

## 유도 과정

$\angle B$를 기준각으로 하면

$$
\sin B = \frac{b}{c}, \quad \cos B = \frac{a}{c}, \quad \tan B = \frac{b}{a}
$$

**① 빗변 $c$를 알 때.** $\cos B = \dfrac{a}{c}$에서 $a = c\cos B$, $\sin B = \dfrac{b}{c}$에서 $b = c\sin B$입니다.

**② 높이 $b$를 알 때.** $\tan B = \dfrac{b}{a}$에서 $a = \dfrac{b}{\tan B}$, $\sin B = \dfrac{b}{c}$에서 $c = \dfrac{b}{\sin B}$입니다.

**③ 밑변 $a$를 알 때.** $\tan B = \dfrac{b}{a}$에서 $b = a\tan B$, $\cos B = \dfrac{a}{c}$에서 $c = \dfrac{a}{\cos B}$입니다.
