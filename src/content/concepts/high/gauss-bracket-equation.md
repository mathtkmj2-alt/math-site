---
title: 가우스 기호를 포함한 방정식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 실수 x보다 크지 않은 최대의 정수를 [x]로 나타내고 이 기호를 가우스 기호라고 합니다. 정수 n에 대하여 n ≤ x < n+1이면 [x]=n이므로, 범위를 나누어 [x]를 정수로 바꾼 뒤 방정식을 풉니다. 교육과정 밖의 내용입니다.
formula: 'n \le x < n + 1 \iff [x] = n\ \ (n\text{은 정수})'
formulas:
  - name: 가우스 기호
    tex: 'n \le x < n + 1 \iff [x] = n'
    note: '$n$은 정수'
figure: |
  size 260 220
  axes -2.6 3.6 -2.6 3.4
  point A1 -2 -2 -
  point A2 -1 -2 -
  point A3 -1.1 -2 -
  point B1 -1 -1 -
  point B2 0 -1 -
  point B3 -0.1 -1 -
  point C1 0 0 -
  point C2 1 0 -
  point C3 0.9 0 -
  point D1 1 1 -
  point D2 2 1 -
  point D3 1.9 1 -
  point E1 2 2 -
  point E2 3 2 -
  point E3 2.9 2 -
  thick A1-A3 B1-B3 C1-C3 D1-D3 E1-E3
  circle A1 0.09 solid
  circle B1 0.09 solid
  circle C1 0.09 solid
  circle D1 0.09 solid
  circle E1 0.09 solid
  circle A2 0.09
  circle B2 0.09
  circle C2 0.09
  circle D2 0.09
  circle E2 0.09
  caption y = [x]의 그래프 (●는 포함, ○는 제외)
points:
  - '**가우스 기호** $[x]$: 실수 $x$보다 크지 않은 최대의 정수 (‘가우스 $x$’라고 읽음)'
  - '$x$가 정수이면 $[x] = x$, 정수가 아니면 $[x]$는 수직선에서 $x$의 바로 왼쪽에 있는 정수'
  - '**풀이**: $[x]$의 값이 바뀌는 정수를 기준으로 $x$의 값의 범위를 나누고, 각 범위에서 $[x]$에 정수를 넣어 풂. 구한 해가 그 범위에 속하는지 확인'
  - '교육과정 밖의 내용'
order: 1118
prerequisites: [high/quadratic-equation-roots]
---

## 개념

$[x]$는 $x$ 이하인 정수 중 가장 큰 것입니다. 예를 들어 $[3.7] = 3$, $[-0.5] = -1$, $[2] = 2$입니다.

## 왜 그럴까?

정수 $n$에 대하여 $n \le x < n + 1$이면, $x$ 이하인 정수는 $n, n - 1, n - 2, \cdots$이고 $n + 1$은 $x$보다 큽니다. 따라서 $x$ 이하인 가장 큰 정수는 $n$, 즉 $[x] = n$입니다. 그래서 $x$의 범위를 $n \le x < n + 1$로 나누면 그 범위에서 $[x]$는 상수 $n$이 되어 보통의 방정식으로 풀 수 있습니다.
