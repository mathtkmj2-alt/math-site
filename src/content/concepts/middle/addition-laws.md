---
title: 덧셈의 계산 법칙
level: middle
grade: 중1
category: 정수와 유리수
summary: 유리수의 덧셈에서 교환법칙 a+b=b+a와 결합법칙 (a+b)+c=a+(b+c)가 성립합니다. 그래서 세 개 이상의 수는 순서를 바꾸거나 묶어서 편리하게 더할 수 있습니다.
formula: '\begin{aligned}&a+b = b+a \\ &(a+b)+c = a+(b+c)\end{aligned}'
formulas:
  - name: 덧셈의 교환법칙
    tex: 'a+b = b+a'
    note: '두 수의 순서를 바꾸어 더해도 결과가 같음'
  - name: 덧셈의 결합법칙
    tex: '(a+b)+c = a+(b+c)'
    note: '세 수 중 어느 두 수를 먼저 더해도 결과가 같음'
points:
  - '$a$, $b$, $c$는 유리수'
  - '결합법칙이 성립하므로 세 수의 덧셈은 괄호 없이 $a+b+c$로 씀'
order: 121
prerequisites: [middle/rational-addition]
---

## 개념

교환법칙과 결합법칙을 함께 쓰면 합이 0이 되거나 계산이 쉬운 수끼리 먼저 묶을 수 있습니다.

$$
\begin{aligned}
&(+6)+(-11)+(-6) \\
&= (+6)+(-6)+(-11) &&\text{교환법칙} \\
&= \{(+6)+(-6)\}+(-11) &&\text{결합법칙} \\
&= 0+(-11) = -11
\end{aligned}
$$

분수가 섞여 있으면 분모가 같은 수끼리 모아 더하면 편리합니다.
