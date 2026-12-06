---
title: 제곱근의 대소 관계
level: middle
grade: 중3
category: 실수와 그 계산
summary: 양수 a, b에 대하여 a<b이면 √a<√b이고, 거꾸로 √a<√b이면 a<b입니다. 근호가 없는 수와 비교할 때는 그 수를 근호가 있는 꼴로 바꿉니다.
formula: '\begin{aligned}&a < b \iff \sqrt{a} < \sqrt{b} \\ &\sqrt{a} < \sqrt{b} \iff -\sqrt{a} > -\sqrt{b} \\ &(a > 0,\ b > 0)\end{aligned}'
formulas:
  - name: 제곱근의 대소 관계
    tex: 'a < b \iff \sqrt{a} < \sqrt{b}'
    note: '$a > 0$, $b > 0$'
  - name: 음의 제곱근의 대소 관계
    tex: '\sqrt{a} < \sqrt{b} \iff -\sqrt{a} > -\sqrt{b}'
  - name: 근호가 없는 수와 비교
    tex: 'a = \sqrt{a^2}\ \text{로 바꾸어 비교}'
    note: '$a > 0$. 예) $5 = \sqrt{25} < \sqrt{27}$'
points:
  - '넓이가 넓은 정사각형일수록 한 변의 길이가 김: $a < b$이면 $\sqrt{a} < \sqrt{b}$'
  - '한 변의 길이가 길수록 넓이가 넓음: $\sqrt{a} < \sqrt{b}$이면 $a < b$'
  - '음수끼리는 부등호 방향이 반대: $\sqrt{3} < \sqrt{5}$이므로 $-\sqrt{3} > -\sqrt{5}$'
  - '$n < \sqrt{x} < m$ ($n$, $m$ 양수)을 만족하는 $x$는 각 변을 제곱한 $n^2 < x < m^2$에서 구함'
order: 306
figure: |
  caption 넓이 a < 넓이 b 이면 √a < √b
  point O 0 0 -
  point P 2 0 -
  point Q 2 2 -
  point R 0 2 -
  point S 3 0 -
  point T 3 3 -
  point U 0 3 -
  fill O-P-Q-R 1
  poly O-S-T-U
  poly O-P-Q-R
  label O-P "√a"
  label S-T "√b"
  text 1 1 "넓이 a"
  text 2.2 2.6 "넓이 b"
prerequisites: [middle/square-root-properties, middle/inequality-properties]
---

## 개념

$a > 0$, $b > 0$일 때

$$
a < b \iff \sqrt{a} < \sqrt{b}
$$

입니다. 근호가 있는 수와 없는 수를 비교할 때는 근호가 없는 양수 $a$를 $\sqrt{a^2}$으로 바꾼 뒤 근호 안의 수끼리 비교합니다. 예) $4 = \sqrt{16}$이고 $\sqrt{16} > \sqrt{15}$이므로 $4 > \sqrt{15}$

## 왜 그럴까?

넓이가 $a$, $b$인 정사각형의 한 변의 길이는 각각 $\sqrt{a}$, $\sqrt{b}$입니다. 위 그림처럼 넓이가 작은 정사각형은 넓이가 큰 정사각형 안에 들어가므로 한 변의 길이도 짧습니다. 거꾸로 한 변이 짧으면 넓이도 작습니다.

식으로는 $\sqrt{a} < \sqrt{b}$의 양변에 양수 $\sqrt{a}$, $\sqrt{b}$를 각각 곱하면

$$
a = \sqrt{a}\sqrt{a} < \sqrt{a}\sqrt{b} < \sqrt{b}\sqrt{b} = b
$$

이므로 $a < b$입니다. 또 부등식의 양변에 $-1$을 곱하면 부등호 방향이 바뀌므로 $-\sqrt{a} > -\sqrt{b}$입니다.
