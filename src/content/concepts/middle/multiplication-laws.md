---
title: 곱셈의 계산 법칙
level: middle
grade: 중1
category: 정수와 유리수
summary: 유리수의 곱셈에서 교환법칙 a×b=b×a와 결합법칙 (a×b)×c=a×(b×c)가 성립합니다. 그래서 세 수 이상의 곱셈은 순서를 바꾸거나 묶어서 편리하게 계산할 수 있습니다.
formula: '\begin{aligned}&a\times b = b\times a \\ &(a\times b)\times c = a\times(b\times c)\end{aligned}'
formulas:
  - name: 곱셈의 교환법칙
    tex: 'a\times b = b\times a'
    note: '두 수의 순서를 바꾸어 곱해도 결과가 같음'
  - name: 곱셈의 결합법칙
    tex: '(a\times b)\times c = a\times(b\times c)'
    note: '세 수 중 어느 두 수를 먼저 곱해도 결과가 같음'
points:
  - '$a$, $b$, $c$는 유리수'
  - '결합법칙이 성립하므로 세 수의 곱셈은 괄호 없이 $a\times b\times c$로 씀'
order: 125
prerequisites: [middle/signed-number-operations]
---

## 개념

곱해서 10, 100처럼 계산이 쉬운 수가 되는 것끼리 먼저 묶습니다.

$$
\begin{aligned}
&(-25)\times(+7)\times(-4) \\
&= (+7)\times(-25)\times(-4) &&\text{교환법칙} \\
&= (+7)\times\{(-25)\times(-4)\} &&\text{결합법칙} \\
&= (+7)\times(+100) = 700
\end{aligned}
$$
