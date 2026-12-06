---
title: 실수의 대소 관계
level: middle
grade: 중3
category: 실수와 그 계산
summary: 실수도 유리수처럼 음수 < 0 < 양수이고, 수직선에서 오른쪽에 있는 수가 큽니다. 두 실수 a, b는 a-b의 부호로 크기를 비교합니다.
formula: '\begin{aligned}&a - b > 0 \iff a > b \\ &a - b = 0 \iff a = b \\ &a - b < 0 \iff a < b\end{aligned}'
formulas:
  - name: 차를 이용한 두 실수의 대소 비교
    tex: '\begin{aligned}&a - b > 0 \iff a > b \\ &a - b = 0 \iff a = b \\ &a - b < 0 \iff a < b\end{aligned}'
  - name: 부호에 따른 대소
    tex: '(\text{음수}) < 0 < (\text{양수})'
points:
  - '양수는 0보다 크고, 음수는 0보다 작음. 양수는 음수보다 큼'
  - '양수끼리는 절댓값이 큰 수가 크고, 음수끼리는 절댓값이 큰 수가 작음'
  - '수직선에서 오른쪽에 있는 점이 나타내는 수가 더 큼'
  - '근호가 있는 수끼리는 차의 부호, 제곱근의 대소 관계, 어림한 값($\sqrt{2} = 1.414\cdots$ 등) 중 편한 방법으로 비교'
  - '부등식의 성질: 양변에 같은 수를 더하거나 빼도 부등호 방향은 그대로. 예) $\sqrt{5} < \sqrt{7}$이면 $\sqrt{5} + 3 < \sqrt{7} + 3$'
order: 512
figure: |
  caption 수직선에서 오른쪽에 있을수록 큰 수
  size 320 120
  point L -3.4 0 -
  point R 3.6 0 -
  point N3 -3 0 s dot "-3"
  point N2 -2 0 s dot "-2"
  point N1 -1 0 s dot "-1"
  point O 0 0 s dot "0"
  point A1 1 0 s dot "1"
  point A2 2 0 s dot "2"
  point A3 3 0 s dot "3"
  point P 1.7321 0 n dot "√3"
  point Q -2.2361 0 n dot "-√5"
  point S 3.1416 0 n dot "π"
  seg L-R
  point Z 0 -1.1 -
  text -1.7 -0.8 "← 작아진다"
  text 1.7 -0.8 "커진다 →"
prerequisites: [middle/real-number-line, middle/square-root-comparison, middle/inequality-properties]
---

## 개념

실수의 대소 관계는 유리수와 같습니다. 수직선에서 오른쪽에 있는 점이 나타내는 수가 더 크므로

- $(\text{음수}) < 0 < (\text{양수})$
- 양수끼리는 절댓값이 큰 수가 크고, 음수끼리는 절댓값이 큰 수가 작습니다.

두 실수 $a$, $b$는 $a - b$의 부호로 비교합니다. $a - b > 0$이면 $a > b$, $a - b = 0$이면 $a = b$, $a - b < 0$이면 $a < b$입니다.

## 왜 그럴까?

$a - b > 0$의 양변에 $b$를 더하면 부등호 방향이 그대로이므로 $a > b$입니다. 나머지도 같습니다.

예를 들어 $4 - \sqrt{3}$과 $2$를 비교하면

$$
\begin{aligned}
(4 - \sqrt{3}) - 2 &= 2 - \sqrt{3} \\
&= \sqrt{4} - \sqrt{3} > 0
\end{aligned}
$$

이므로 $4 - \sqrt{3} > 2$입니다.
