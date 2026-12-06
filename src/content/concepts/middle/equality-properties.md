---
title: 등식의 성질
level: middle
grade: 중1
category: 문자와 식
summary: 등식의 양변에 같은 수를 더하거나, 빼거나, 곱하거나, 0이 아닌 같은 수로 나누어도 등식은 성립합니다. 이 성질로 방정식을 x=(수) 꼴로 고쳐 해를 구합니다.
formula: '\begin{aligned}&a = b \Rightarrow a + c = b + c,\ a - c = b - c \\ &a = b \Rightarrow ac = bc,\ \dfrac{a}{c} = \dfrac{b}{c}\ (c \neq 0)\end{aligned}'
formulas:
  - name: 등식의 성질 ⑴ 양변에 같은 수를 더하기
    tex: 'a = b \Rightarrow a + c = b + c'
  - name: 등식의 성질 ⑵ 양변에서 같은 수를 빼기
    tex: 'a = b \Rightarrow a - c = b - c'
  - name: 등식의 성질 ⑶ 양변에 같은 수를 곱하기
    tex: 'a = b \Rightarrow ac = bc'
  - name: 등식의 성질 ⑷ 양변을 0이 아닌 같은 수로 나누기
    tex: 'a = b \Rightarrow \dfrac{a}{c} = \dfrac{b}{c}'
    note: '$c \neq 0$ (0으로 나누는 경우는 생각할 수 없음)'
points:
  - '양변에서 $c$를 빼는 것은 양변에 $-c$를 더하는 것과 같음'
  - '양변을 $c$($c \neq 0$)로 나누는 것은 양변에 $\frac{1}{c}$을 곱하는 것과 같음'
  - '**등식의 성질을 이용한 방정식의 풀이**: 등식의 성질로 방정식을 $x = (\text{수})$ 꼴로 고쳐 해를 구함'
order: 141
prerequisites: [middle/identity]
---

## 개념

$a = b$이면 다음이 성립합니다.

1. $a + c = b + c$ — 양변에 같은 수를 더하여도 등식은 성립합니다.
2. $a - c = b - c$ — 양변에서 같은 수를 빼어도 등식은 성립합니다.
3. $ac = bc$ — 양변에 같은 수를 곱하여도 등식은 성립합니다.
4. $\dfrac{a}{c} = \dfrac{b}{c}$ ($c \neq 0$) — 양변을 0이 아닌 같은 수로 나누어도 등식은 성립합니다.

## 유도 과정

$a = b$는 $a$와 $b$가 같은 수라는 뜻이므로, 같은 수에 같은 계산을 하면 결과도 같습니다. 0으로 나누는 것은 정의되지 않으므로 ⑷에만 $c \neq 0$이라는 조건이 붙습니다.

**방정식 풀기.** 성질을 차례로 써서 $x = (\text{수})$ 꼴로 만듭니다.

$$
\begin{aligned}
x + 7 &= 2 \\
x + 7 - 7 &= 2 - 7 \quad (\text{성질 2}) \\
x &= -5
\end{aligned}
$$

$$
\begin{aligned}
\frac{x}{3} &= -2 \\
\frac{x}{3} \times 3 &= -2 \times 3 \quad (\text{성질 3}) \\
x &= -6
\end{aligned}
$$

$$
\begin{aligned}
4x &= -12 \\
\frac{4x}{4} &= \frac{-12}{4} \quad (\text{성질 4}) \\
x &= -3
\end{aligned}
$$
