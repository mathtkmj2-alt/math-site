---
title: 무리수의 정수 부분과 소수 부분
level: middle
grade: 중3
category: 실수와 그 계산
summary: 무리수는 정수 부분과 소수 부분의 합으로 나눌 수 있습니다. n ≤ √k < n+1이면 √k의 정수 부분은 n, 소수 부분은 √k − n입니다.
formula: '\begin{aligned}&(\text{무리수}) = (\text{정수 부분}) + (\text{소수 부분}) \\ &(\text{소수 부분}) = (\text{무리수}) - (\text{정수 부분}) \\ &0 < (\text{소수 부분}) < 1\end{aligned}'
formulas:
  - name: 정수 부분과 소수 부분
    tex: '(\text{무리수}) = (\text{정수 부분}) + (\text{소수 부분})'
    note: '$0 < (\text{소수 부분}) < 1$'
  - name: 소수 부분 구하기
    tex: '(\text{소수 부분}) = (\text{무리수}) - (\text{정수 부분})'
  - name: $\sqrt{k}$의 정수 부분
    tex: '\begin{aligned}&n < \sqrt{k} < n + 1 \text{이면} \\ &\text{정수 부분 } n,\ \text{소수 부분 } \sqrt{k} - n\end{aligned}'
    note: '$n^2 < k < (n+1)^2$인 자연수 $n$을 찾음'
points:
  - '예) $\sqrt{3} = 1.732\cdots = 1 + 0.732\cdots$이므로 정수 부분 1, 소수 부분 $\sqrt{3} - 1$'
  - '$\sqrt{2}$, $\sqrt{3}$의 정수 부분은 1'
  - '$\sqrt{5}$, $\sqrt{6}$, $\sqrt{7}$, $\sqrt{8}$의 정수 부분은 2'
  - '$\sqrt{10}$, $\sqrt{11}$, …, $\sqrt{15}$의 정수 부분은 3'
  - '$a + \sqrt{k}$ ($a$ 정수)의 정수 부분은 $a + (\sqrt{k}\text{의 정수 부분})$, 소수 부분은 $\sqrt{k}$의 소수 부분과 같음'
order: 322
figure: |
  caption 2 < √5 < 3 이므로 √5 = 2 + (√5 - 2)
  size 300 110
  point L 0.6 0 -
  point R 3.4 0 -
  point A1 1 0 s dot "1"
  point A2 2 0 s dot "2"
  point A3 3 0 s dot "3"
  point P 2.2361 0 n dot "√5"
  seg L-R
  thick A2-P
  point Z 2 -0.9 -
  text 2.12 -0.65 "√5-2"
prerequisites: [middle/real-number-comparison, middle/square-root-comparison]
---

## 개념

무리수는 순환하지 않는 무한소수이므로 소수점 앞의 **정수 부분**과 0보다 크고 1보다 작은 **소수 부분**으로 나눌 수 있습니다. 소수 부분은 끝없이 이어지므로 숫자로 다 쓸 수 없고, $(\text{무리수}) - (\text{정수 부분})$으로 나타냅니다.

## 유도 과정

$\sqrt{k}$의 정수 부분은 $k$를 사이에 두는 두 제곱수를 찾아서 구합니다.

1. $n^2 < k < (n + 1)^2$인 자연수 $n$을 찾습니다. 예) $4 < 5 < 9$
2. 제곱근의 대소 관계에서 $n < \sqrt{k} < n + 1$입니다. 예) $2 < \sqrt{5} < 3$
3. 정수 부분은 $n$, 소수 부분은 $\sqrt{k} - n$입니다. 예) $\sqrt{5}$의 정수 부분 2, 소수 부분 $\sqrt{5} - 2$

$4 - \sqrt{5}$처럼 빼는 꼴은 부등식의 성질로 범위를 다시 구합니다. $2 < \sqrt{5} < 3$의 각 변에 $-1$을 곱하면 $-3 < -\sqrt{5} < -2$이고, 4를 더하면 $1 < 4 - \sqrt{5} < 2$이므로 정수 부분은 1, 소수 부분은 $(4 - \sqrt{5}) - 1 = 3 - \sqrt{5}$입니다.
