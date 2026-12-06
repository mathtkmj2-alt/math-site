---
title: 복잡한 식의 인수분해
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 복잡한 식은 공통인수로 묶기, 공통부분 치환, 항을 적당히 묶기, 한 문자에 대해 내림차순 정리 등으로 인수분해 공식을 쓸 수 있는 꼴로 바꾸어 인수분해합니다.
formula: '\begin{aligned}&ax + ay + bx + by = (a+b)(x+y) \\ &a^2 + 2ab + b^2 - c^2 \\ &\quad = (a+b+c)(a+b-c)\end{aligned}'
formulas:
  - name: 공통인수로 묶은 뒤 공식 이용
    tex: 'ma^2 - mb^2 = m(a+b)(a-b)'
  - name: 공통부분을 치환
    tex: '\begin{aligned}&(\square)^2 + p(\square) + q \\ &\quad \Rightarrow\; A^2 + pA + q\end{aligned}'
    note: '공통부분을 $A$로 놓고 인수분해한 뒤 원래 식을 괄호째 대입. 공통부분이 둘이면 $A$, $B$로 치환'
  - name: 항이 4개 ― (2항)+(2항)으로 묶기
    tex: '\begin{aligned}&ax + ay + bx + by \\ &= a(x+y) + b(x+y) \\ &= (a+b)(x+y)\end{aligned}'
    note: '공통인수가 생기도록 두 항씩 묶음'
  - name: 항이 4개 ― (3항)+(1항)으로 묶기
    tex: '\begin{aligned}&a^2 + 2ab + b^2 - c^2 \\ &= (a+b)^2 - c^2 \\ &= (a+b+c)(a+b-c)\end{aligned}'
    note: '세 항으로 완전제곱식을 만들어 $A^2 - B^2$ 꼴로 바꿈'
points:
  - '항이 3개 이하: 공통인수로 묶은 뒤 공식, 또는 공통부분을 치환'
  - '항이 5개 이상이고 문자마다 차수가 다르면 **차수가 가장 낮은 문자**에 대하여 내림차순으로 정리'
  - '항이 5개 이상이고 차수가 같으면 **어느 한 문자**에 대하여 내림차순으로 정리한 뒤 이차식처럼 인수분해'
  - '**내림차순**: 한 문자에 대하여 차수가 높은 항부터 낮은 항의 순서로 정리하는 것'
  - '**차수**: 어떤 항에서 한 문자가 곱해진 개수. 예) $3x^2$에서 $x$의 차수는 2'
  - '$(x+a)(x+b)(x+c)(x+d) + k$ 꼴은 $a+d = b+c$가 되게 짝지어 전개한 뒤 공통부분을 치환'
  - '인수분해는 더 이상 인수분해할 수 없을 때까지 함'
order: 346
prerequisites: [middle/factorization-formulas, middle/perfect-square-factoring, middle/common-part-expansion]
---

## 개념

인수분해 공식을 바로 쓸 수 없는 식은 먼저 공식을 쓸 수 있는 꼴로 바꿉니다.

1. 공통인수가 있으면 묶습니다.
2. 공통부분이 있으면 한 문자로 치환합니다.
3. 항이 4개이면 (2항)+(2항) 또는 (3항)+(1항)으로 묶습니다.
4. 항이 5개 이상이면 한 문자에 대하여 내림차순으로 정리합니다.

## 유도 과정

**공통인수로 묶은 뒤 공식.**

$$
2x^3 - 8x = 2x(x^2 - 4) = 2x(x+2)(x-2)
$$

**공통부분 치환.** $(a+1)^2 - 5(a+1) + 6$에서 $a + 1 = A$로 놓으면

$$
\begin{aligned}
A^2 - 5A + 6 &= (A-2)(A-3) \\
&= \{(a+1)-2\}\{(a+1)-3\} \\
&= (a-1)(a-2)
\end{aligned}
$$

공통부분이 둘이면 각각 치환합니다. $(2a+1)^2 - (a-3)^2$에서 $2a+1 = A$, $a-3 = B$로 놓으면

$$
\begin{aligned}
A^2 - B^2 &= (A+B)(A-B) \\
&= (3a-2)(a+4)
\end{aligned}
$$

**(2항)+(2항).**

$$
\begin{aligned}
xy - 3x + 2y - 6 &= x(y-3) + 2(y-3) \\
&= (y-3)(x+2)
\end{aligned}
$$

**(3항)+(1항).**

$$
\begin{aligned}
x^2 - 6x + 9 - y^2 &= (x-3)^2 - y^2 \\
&= (x+y-3)(x-y-3)
\end{aligned}
$$

**차수가 다른 경우.** $x^2 + xy - 3x - 2y + 2$는 $y$의 차수가 1로 가장 낮으므로 $y$에 대하여 정리합니다.

$$
\begin{aligned}
&(x-2)y + (x^2 - 3x + 2) \\
&= (x-2)y + (x-1)(x-2) \\
&= (x-2)(x+y-1)
\end{aligned}
$$

**차수가 같은 경우.** $x^2 + 2xy + y^2 - x - y - 6$을 $x$에 대하여 정리하면

$$
\begin{aligned}
&x^2 + (2y-1)x + (y^2 - y - 6) \\
&= x^2 + (2y-1)x + (y-3)(y+2)
\end{aligned}
$$

곱이 $(y-3)(y+2)$이고 합이 $2y-1$인 두 식은 $y-3$, $y+2$이므로

$$
\begin{aligned}
&x^2 + 2xy + y^2 - x - y - 6 \\
&= (x+y-3)(x+y+2)
\end{aligned}
$$

**일차식 네 개의 곱 + 상수.** $(x+1)(x+2)(x+3)(x+4) + 1$은 $1+4 = 2+3$이 되게 짝지으면 공통부분 $x^2 + 5x = A$가 생깁니다.

$$
\begin{aligned}
&(x^2+5x+4)(x^2+5x+6) + 1 \\
&= (A+4)(A+6) + 1 = A^2 + 10A + 25 \\
&= (A+5)^2 = (x^2+5x+5)^2
\end{aligned}
$$
