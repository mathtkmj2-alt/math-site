---
title: 일반형으로 나타낸 두 직선의 위치 관계
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 두 직선 ax + by + c = 0, a'x + b'y + c' = 0의 평행, 일치, 한 점에서 만남, 수직 조건을 계수의 비로 나타내고, 연립방정식의 해의 개수와 연결합니다.
formula: '\begin{aligned}&\text{평행: } \frac{a}{a''} = \frac{b}{b''} \neq \frac{c}{c''} \\ &\text{수직: } aa'' + bb'' = 0\end{aligned}'
formulas:
  - name: 두 직선의 평행 조건
    tex: '\frac{a}{a''} = \frac{b}{b''} \neq \frac{c}{c''}'
    note: '교점 없음, 연립방정식의 해 없음'
  - name: 두 직선이 일치할 조건
    tex: '\frac{a}{a''} = \frac{b}{b''} = \frac{c}{c''}'
    note: '교점 무수히 많음, 연립방정식의 해 무수히 많음'
  - name: 두 직선이 한 점에서 만날 조건
    tex: '\frac{a}{a''} \neq \frac{b}{b''}'
    note: '교점 한 개, 연립방정식의 해 한 쌍'
  - name: 두 직선의 수직 조건
    tex: 'aa'' + bb'' = 0'
figure: |
  size 260 200
  axes -1.2 6.2 -1.2 4.2
  point A1 -1 3.5 -
  point A2 5 0.5 -
  point B1 0.5 -1 -
  point B2 3 4 -
  point R 2 2 - dot
  seg A1-A2 B1-B2
  right A2 R B2
  text 4.8 1.9 "ax+by+c=0"
  text 4.7 4.05 "a′x+b′y+c′=0"
  caption 두 직선의 방정식을 연립한 해가 교점의 좌표
points:
  - '두 직선 $ax + by + c = 0$, $a''x + b''y + c'' = 0$에 대한 조건 (분모가 0이 아닐 때)'
  - '두 직선의 교점의 개수 = 두 방정식을 연립한 연립방정식의 해의 개수'
order: 2016
prerequisites: [high/parallel-perpendicular-lines, high/line-general-form]
---

## 유도 과정

$b \neq 0$, $b' \neq 0$일 때 두 직선을 표준형으로 바꾸면

$$
y = -\frac{a}{b}x - \frac{c}{b}, \quad y = -\frac{a'}{b'}x - \frac{c'}{b'}
$$

이므로 기울기는 $-\dfrac{a}{b}$, $-\dfrac{a'}{b'}$, $y$절편은 $-\dfrac{c}{b}$, $-\dfrac{c'}{b'}$입니다.

- **평행:** $-\dfrac{a}{b} = -\dfrac{a'}{b'}$, $-\dfrac{c}{b} \neq -\dfrac{c'}{b'}$에서 $\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}$
- **일치:** 기울기와 $y$절편이 모두 같으므로 $\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}$
- **한 점에서 만남:** 기울기가 다르므로 $\dfrac{a}{a'} \neq \dfrac{b}{b'}$
- **수직:** $\left(-\dfrac{a}{b}\right) \times \left(-\dfrac{a'}{b'}\right) = -1$에서 $aa' = -bb'$, 즉 $aa' + bb' = 0$

수직 조건 $aa' + bb' = 0$은 한 직선이 $x$축에, 다른 직선이 $y$축에 평행한 경우(예: $a = 0$, $b' = 0$)에도 그대로 성립합니다.
