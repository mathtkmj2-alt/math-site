---
title: 최대공약수와 최소공배수의 관계
level: middle
grade: 중1
category: 소인수분해
summary: 두 자연수 A, B의 최대공약수를 G, 최소공배수를 L이라 하면 A=G×a, B=G×b(a, b는 서로소)이고 L=G×a×b, A×B=G×L이 성립합니다.
formula: '\begin{aligned}&A = G \times a,\ B = G \times b \\ &L = G \times a \times b \\ &A \times B = G \times L\end{aligned}'
formulas:
  - name: 최대공약수로 나타내기
    tex: 'A = G \times a,\quad B = G \times b'
    note: '$G$는 $A$, $B$의 최대공약수, $a$와 $b$는 서로소'
  - name: 최소공배수
    tex: 'L = G \times a \times b'
  - name: 두 자연수의 곱
    tex: 'A \times B = G \times L'
    note: '(두 자연수의 곱) = (최대공약수) × (최소공배수)'
points:
  - '두 자연수의 곱, 최대공약수, 최소공배수 중 두 가지를 알면 나머지 하나를 구할 수 있음'
order: 108
prerequisites: [middle/greatest-common-divisor, middle/least-common-multiple]
---

## 개념

두 자연수 $A$, $B$의 최대공약수가 $G$, 최소공배수가 $L$일 때, $A$와 $B$를 $G$로 나눈 몫을 $a$, $b$라 하면 $a$와 $b$는 서로소이고 다음이 성립합니다.

$$
\begin{aligned}
A &= G \times a,\quad B = G \times b \\
L &= G \times a \times b \\
A \times B &= G \times L
\end{aligned}
$$

## 유도 과정

**1단계.** $A$, $B$를 최대공약수 $G$로 나누면 몫 $a$, $b$에는 더 이상 1 이외의 공약수가 없으므로 서로소입니다.

$$
\begin{array}{r|rr}
G & A & B \\ \hline
  & a & b
\end{array}
$$

**2단계.** 나눗셈으로 최소공배수를 구하면 나눈 수와 마지막 몫을 모두 곱하므로 $L = G \times a \times b$입니다.

**3단계.** 두 수의 곱을 정리하면

$$
\begin{aligned}
A \times B &= (G \times a) \times (G \times b) \\
&= G \times (G \times a \times b) \\
&= G \times L
\end{aligned}
$$

**확인.** 18과 24의 최대공약수는 6이고 $18 = 6 \times 3$, $24 = 6 \times 4$입니다. 최소공배수는 $6 \times 3 \times 4 = 72$이고, $18 \times 24 = 432 = 6 \times 72$입니다.
