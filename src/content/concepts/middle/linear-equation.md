---
title: 일차방정식의 풀이
level: middle
grade: 중1
category: 문자와 식
summary: 일차방정식은 x를 포함한 항은 좌변으로, 상수항은 우변으로 이항한 뒤 ax=b (a≠0) 꼴로 정리하고, 양변을 x의 계수 a로 나누어 풉니다.
formula: 'ax = b\ (a \neq 0) \Rightarrow x = \dfrac{b}{a}'
formulas:
  - name: 일차방정식의 해
    tex: 'ax = b \Rightarrow x = \dfrac{b}{a}'
    note: '$a \neq 0$'
  - name: ax+b=0 꼴의 해
    tex: 'ax + b = 0 \Rightarrow x = -\dfrac{b}{a}'
    note: '$a \neq 0$'
points:
  - '풀이 순서 ① $x$를 포함하는 항은 좌변으로, 상수항은 우변으로 **이항**'
  - '② 양변을 정리하여 $ax = b$ ($a \neq 0$) 꼴로 만듦'
  - '③ 양변을 $x$의 계수 $a$로 나눔'
order: 143
prerequisites: [middle/transposition]
---

## 개념

일차방정식은 다음 순서로 풉니다.

1. 미지수 $x$를 포함하는 항은 좌변으로, 상수항은 우변으로 이항합니다.
2. 양변을 정리하여 $ax = b$ ($a \neq 0$) 꼴로 만듭니다.
3. 양변을 $x$의 계수 $a$로 나눕니다.

## 유도 과정

이항은 등식의 성질 ⑴, ⑵이고, 마지막 나눗셈은 $a \neq 0$이므로 등식의 성질 ⑷를 쓸 수 있습니다. 각 단계에서 해가 바뀌지 않으므로 마지막의 $x = (\text{수})$가 처음 방정식의 해입니다.

$$
\begin{aligned}
5x + 2 &= 2x - 7 \\
5x - 2x &= -7 - 2 \\
3x &= -9 \\
x &= -3
\end{aligned}
$$
