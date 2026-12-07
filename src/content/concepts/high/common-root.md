---
title: 공통인 근을 갖는 방정식
level: high
grade: 공통수학1
category: 방정식과 부등식
summary: 두 방정식 f(x)=0, g(x)=0이 공통인 근 α를 가지면 f(α)=0, g(α)=0을 연립하여 풉니다. 두 식을 변끼리 빼서 최고차항이나 상수항을 없애면 쉽게 풀립니다.
formula: '\begin{cases} f(\alpha) = 0 \\ g(\alpha) = 0 \end{cases}'
formulas:
  - name: 공통인 근의 조건
    tex: '\begin{cases} f(\alpha) = 0 \\ g(\alpha) = 0 \end{cases}'
    note: '두 방정식 $f(x) = 0$, $g(x) = 0$의 공통인 근이 $\alpha$'
  - name: 이차항의 계수가 같을 때
    tex: '\alpha = -\frac{c - c''}{b - b''}'
    note: '$ax^2 + bx + c = 0$, $ax^2 + b''x + c'' = 0$, $b \neq b''$'
  - name: 상수항이 같을 때
    tex: '\alpha = 0 \text{ 또는 } \alpha = -\frac{b - b''}{a - a''}'
    note: '$ax^2 + bx + c = 0$, $a''x^2 + b''x + c = 0$, $a \neq a''$'
points:
  - '공통인 근을 $\alpha$라 하고 두 식에 대입한 뒤, 변끼리 빼서 이차항(또는 상수항)을 없앰'
  - '구한 값을 원래 방정식에 대입하여 조건을 만족하는지 확인'
order: 1216
prerequisites: [high/simultaneous-quadratic]
---

## 유도 과정

**이차항의 계수가 같을 때.** 공통인 근 $\alpha$를 두 식에 넣으면

$$
\begin{cases} a\alpha^2 + b\alpha + c = 0 \\ a\alpha^2 + b'\alpha + c' = 0 \end{cases}
$$

두 식을 변끼리 빼면 $(b - b')\alpha + (c - c') = 0$이므로 $b \neq b'$일 때 $\alpha = -\dfrac{c - c'}{b - b'}$입니다.

**상수항이 같을 때.**

$$
\begin{cases} a\alpha^2 + b\alpha + c = 0 \\ a'\alpha^2 + b'\alpha + c = 0 \end{cases}
$$

두 식을 변끼리 빼면

$$
\begin{aligned}
(a - a')\alpha^2 + (b - b')\alpha &= 0 \\
\alpha\{(a - a')\alpha + (b - b')\} &= 0
\end{aligned}
$$

이므로 $a \neq a'$일 때 $\alpha = 0$ 또는 $\alpha = -\dfrac{b - b'}{a - a'}$입니다. 이때 $\alpha = 0$은 $c = 0$일 때만 실제로 근이 됩니다.
