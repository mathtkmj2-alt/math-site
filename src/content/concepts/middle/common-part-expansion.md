---
title: 공통부분이 있는 식의 전개
level: middle
grade: 중3
category: 다항식의 곱셈과 인수분해
summary: 식에 공통부분이 있으면 그 부분을 한 문자로 치환해 곱셈 공식으로 전개한 뒤 다시 대입합니다. 일차식 네 개의 곱은 상수항의 합이 같도록 둘씩 짝지어 공통부분을 만듭니다.
formula: '\begin{aligned}&(a+b+c)^2 \\ &\quad = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca\end{aligned}'
formulas:
  - name: 세 항의 합의 제곱
    tex: '\begin{aligned}&(a+b+c)^2 \\ &\quad = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca\end{aligned}'
    note: '$a+b = A$로 치환하여 $(A+c)^2$을 전개'
  - name: 공통부분이 있는 식의 전개 (치환)
    tex: '\begin{aligned}&(A+p)(A+q) \\ &\quad = A^2 + (p+q)A + pq\end{aligned}'
    note: '공통부분을 $A$로 치환 → 곱셈 공식으로 전개 → $A$에 원래 식을 대입하여 정리'
  - name: 일차식 네 개의 곱
    tex: '\begin{aligned}&(x+a)(x+b)(x+c)(x+d) \\ &= \{(x+a)(x+d)\}\{(x+b)(x+c)\}\end{aligned}'
    note: '$a+d = b+c$가 되도록 짝지으면 두 이차식에 공통부분 $x^2 + (a+d)x$가 생김'
points:
  - '**치환**: 식의 일부를 다른 한 문자로 바꾸어 놓는 것'
  - '대입할 때는 괄호를 씌워 $A = (a+b)$처럼 넣으면 부호 실수가 줄어듦'
  - '부호가 같은 항과 다른 항이 섞여 있으면 항의 순서를 바꾸어 묶음. 예) $(a+b-c)(a-b+c) = \{a+(b-c)\}\{a-(b-c)\}$'
  - '$(\;)(\;)(\;)(\;)$ 꼴은 상수항의 합이 같은 두 쌍으로 짝지어 먼저 전개'
order: 536
prerequisites: [middle/multiplication-formulas, middle/sum-difference-product, middle/linear-product-formulas]
---

## 개념

식 안에 똑같이 되풀이되는 부분(공통부분)이 있으면, 그 부분을 한 문자 $A$로 **치환**하여 식을 단순하게 만든 뒤 곱셈 공식을 씁니다.

1. 공통부분을 $A$로 치환
2. 곱셈 공식으로 전개
3. $A$에 원래 식을 괄호째 대입하여 정리

## 유도 과정

**세 항의 합의 제곱.** $a+b = A$로 놓으면

$$
\begin{aligned}
&(a+b+c)^2 = (A+c)^2 \\
&= A^2 + 2Ac + c^2 \\
&= (a+b)^2 + 2(a+b)c + c^2 \\
&= a^2 + 2ab + b^2 \\
&\quad + 2ac + 2bc + c^2
\end{aligned}
$$

정리하면 $a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$입니다.

**순서를 바꾸어 공통부분 만들기.** $(x+y-2)(x-y+2)$는 $y-2$를 한 덩어리로 보면 합과 차의 곱입니다.

$$
\begin{aligned}
&\{x+(y-2)\}\{x-(y-2)\} \\
&= x^2 - (y-2)^2 \\
&= x^2 - y^2 + 4y - 4
\end{aligned}
$$

**일차식 네 개의 곱.** $(x-2)(x+1)(x+3)(x+6)$에서 상수항의 합이 $-2+6 = 1+3 = 4$로 같은 것끼리 짝짓습니다.

$$
\begin{aligned}
&\{(x-2)(x+6)\}\{(x+1)(x+3)\} \\
&= (x^2+4x-12)(x^2+4x+3)
\end{aligned}
$$

$x^2 + 4x = A$로 치환하면

$$
\begin{aligned}
&(A-12)(A+3) \\
&= A^2 - 9A - 36 \\
&= (x^2+4x)^2 - 9(x^2+4x) - 36 \\
&= x^4 + 8x^3 + 7x^2 - 36x - 36
\end{aligned}
$$
