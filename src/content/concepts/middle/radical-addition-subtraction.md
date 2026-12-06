---
title: 제곱근의 덧셈과 뺄셈
level: middle
grade: 중3
category: 실수와 그 계산
summary: 근호 안의 수가 같은 부분을 하나의 문자처럼 보고 동류항끼리 모으듯 계산합니다. 괄호가 있으면 분배법칙으로 풀고, 곱셈·나눗셈을 먼저 한 뒤 덧셈·뺄셈을 합니다.
formula: '\begin{aligned}&m\sqrt{a} \pm n\sqrt{a} = (m \pm n)\sqrt{a} \\ &\sqrt{a}(\sqrt{b} \pm \sqrt{c}) = \sqrt{ab} \pm \sqrt{ac} \\ &\sqrt{a} + \sqrt{b} \ne \sqrt{a + b}\end{aligned}'
formulas:
  - name: 제곱근의 덧셈
    tex: 'm\sqrt{a} + n\sqrt{a} = (m + n)\sqrt{a}'
    note: '$a > 0$, $m$, $n$은 유리수'
  - name: 제곱근의 뺄셈
    tex: 'm\sqrt{a} - n\sqrt{a} = (m - n)\sqrt{a}'
  - name: 분배법칙 (앞에 곱하기)
    tex: '\sqrt{a}(\sqrt{b} \pm \sqrt{c}) = \sqrt{ab} \pm \sqrt{ac}'
    note: '$a > 0$, $b > 0$, $c > 0$'
  - name: 분배법칙 (뒤에 곱하기)
    tex: '(\sqrt{a} \pm \sqrt{b})\sqrt{c} = \sqrt{ac} \pm \sqrt{bc}'
  - name: 근호 안이 다를 때
    tex: '\begin{aligned}&\sqrt{a} + \sqrt{b} \ne \sqrt{a + b} \\ &\sqrt{a} - \sqrt{b} \ne \sqrt{a - b}\end{aligned}'
    note: '$a \ne b$. 더 이상 계산할 수 없음'
points:
  - '근호 안의 수가 **같은 것끼리만** 더하고 뺌 (다항식의 동류항 계산과 같음)'
  - '먼저 $\sqrt{a^2 b} = a\sqrt{b}$로 근호 안을 가장 작은 자연수로 바꾸고, 분모에 근호가 있으면 유리화한 뒤 계산. 예) $\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$'
  - '**복잡한 식의 계산 순서**: ① 괄호는 분배법칙으로 전개 ② 나눗셈은 곱셈으로 바꾸고 약분 ③ 근호 안의 제곱인 인수는 밖으로 ④ 분모는 유리화 ⑤ 곱셈·나눗셈 먼저, 덧셈·뺄셈 나중'
  - '덧셈에서도 교환법칙·결합법칙이 성립'
  - '$a + b\sqrt{k}$ ($a$, $b$ 유리수, $\sqrt{k}$ 무리수)가 유리수가 되려면 $b = 0$'
order: 320
prerequisites: [middle/radical-operations, middle/rationalizing-denominator, middle/polynomial-operations]
---

## 개념

$\sqrt{a}$를 문자 $x$처럼 보면 $3x + 5x = 8x$와 같은 원리로

$$
\begin{aligned}
&3\sqrt{a} + 5\sqrt{a} = 8\sqrt{a} \\
&3\sqrt{a} - 5\sqrt{a} = -2\sqrt{a}
\end{aligned}
$$

입니다. 근호 안이 다른 $\sqrt{2} + \sqrt{3}$은 $x + y$처럼 더 이상 묶을 수 없습니다. $\sqrt{2} + \sqrt{3} = 3.146\cdots$이고 $\sqrt{5} = 2.236\cdots$이므로 $\sqrt{2} + \sqrt{3} \ne \sqrt{5}$입니다.

## 유도 과정

**1단계. 동류항 묶기.** 분배법칙에 따라 $m\sqrt{a} + n\sqrt{a} = (m + n)\sqrt{a}$입니다.

**2단계. 괄호 풀기.** 분배법칙과 제곱근의 곱셈으로

$$
\begin{aligned}
&\sqrt{a}(\sqrt{b} + \sqrt{c}) \\
&= \sqrt{a}\sqrt{b} + \sqrt{a}\sqrt{c} \\
&= \sqrt{ab} + \sqrt{ac}
\end{aligned}
$$

**3단계. 섞인 식.** 예를 들어

$$
\begin{aligned}
&\sqrt{2}(\sqrt{6} - 3) + \frac{6}{\sqrt{3}} \\
&= \sqrt{12} - 3\sqrt{2} + \frac{6\sqrt{3}}{3} \\
&= 2\sqrt{3} - 3\sqrt{2} + 2\sqrt{3} \\
&= 4\sqrt{3} - 3\sqrt{2}
\end{aligned}
$$
