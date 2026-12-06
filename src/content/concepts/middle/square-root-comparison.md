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
  - '음수끼리는 부등호 방향이 반대: $\sqrt{3} < \sqrt{5}$이므로 $-\sqrt{3} > -\sqrt{5}$'
  - '$n < \sqrt{x} < m$ ($n$, $m$ 양수)을 만족하는 $x$는 각 변을 제곱한 $n^2 < x < m^2$에서 구함'
order: 306
prerequisites: [middle/square-root-properties, middle/inequality-properties]
---

## 개념

$a > 0$, $b > 0$일 때

$$
a < b \iff \sqrt{a} < \sqrt{b}
$$

입니다. 근호가 있는 수와 없는 수를 비교할 때는 근호가 없는 양수 $a$를 $\sqrt{a^2}$으로 바꾼 뒤 근호 안의 수끼리 비교합니다. 예) $4 = \sqrt{16}$이고 $\sqrt{16} > \sqrt{15}$이므로 $4 > \sqrt{15}$

## 왜 그럴까?

$\sqrt{a} < \sqrt{b}$의 양변에 양수 $\sqrt{a}$, $\sqrt{b}$를 각각 곱하면

$$
a = \sqrt{a}\sqrt{a} < \sqrt{a}\sqrt{b} < \sqrt{b}\sqrt{b} = b
$$

이므로 $a < b$입니다. 또 부등식의 양변에 $-1$을 곱하면 부등호 방향이 바뀌므로 $-\sqrt{a} > -\sqrt{b}$입니다.
