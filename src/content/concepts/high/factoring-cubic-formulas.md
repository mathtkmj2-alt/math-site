---
title: 세제곱이 나오는 인수분해 공식
level: high
grade: 공통수학1
category: 다항식
summary: 완전세제곱식, 세제곱의 합과 차, a³+b³+c³−3abc, a⁴+a²b²+b⁴의 인수분해 공식입니다. 모두 곱셈 공식을 거꾸로 읽은 것입니다.
formula: '\begin{aligned}&a^3 + b^3 = (a+b)(a^2 - ab + b^2) \\ &a^3 - b^3 = (a-b)(a^2 + ab + b^2)\end{aligned}'
formulas:
  - name: 완전세제곱식 (합)
    tex: 'a^3 + 3a^2b + 3ab^2 + b^3 = (a + b)^3'
  - name: 완전세제곱식 (차)
    tex: 'a^3 - 3a^2b + 3ab^2 - b^3 = (a - b)^3'
  - name: 세제곱의 합
    tex: 'a^3 + b^3 = (a + b)(a^2 - ab + b^2)'
  - name: 세제곱의 차
    tex: 'a^3 - b^3 = (a - b)(a^2 + ab + b^2)'
  - name: '$a^3+b^3+c^3-3abc$'
    tex: '\begin{aligned}&a^3 + b^3 + c^3 - 3abc \\ &= (a+b+c) \\ &\quad \times (a^2+b^2+c^2-ab-bc-ca)\end{aligned}'
  - name: '$a^3+b^3+c^3-3abc$ (완전제곱식의 합 꼴)'
    tex: '\begin{aligned}&a^3 + b^3 + c^3 - 3abc \\ &= \frac{1}{2}(a+b+c) \\ &\quad \times \{(a-b)^2+(b-c)^2+(c-a)^2\}\end{aligned}'
  - name: '$a^4+a^2b^2+b^4$'
    tex: '\begin{aligned}&a^4 + a^2b^2 + b^4 \\ &= (a^2 + ab + b^2)(a^2 - ab + b^2)\end{aligned}'
order: 1028
prerequisites: [high/factoring-formulas, high/expansion-formulas-cubic]
---

## 왜 그럴까?

모두 세제곱이 나오는 곱셈 공식을 거꾸로 읽은 것이므로 우변을 전개하면 좌변이 나옵니다. 여기서는 인수분해 방향으로 만들어 봅니다.

**세제곱의 합.** $(a+b)^3 = a^3 + b^3 + 3ab(a+b)$이므로

$$
\begin{aligned}
a^3 + b^3 &= (a+b)^3 - 3ab(a+b) \\
&= (a+b)\{(a+b)^2 - 3ab\} \\
&= (a+b)(a^2 - ab + b^2)
\end{aligned}
$$

$b$ 자리에 $-b$를 넣으면 세제곱의 차 공식이 됩니다.

**$a^3+b^3+c^3-3abc$의 다른 꼴.** 둘째 인수를 완전제곱식의 합으로 바꿉니다.

$$
\begin{aligned}
&a^2+b^2+c^2-ab-bc-ca \\
&= \frac{1}{2}\{(a-b)^2+(b-c)^2+(c-a)^2\}
\end{aligned}
$$

**$a^4+a^2b^2+b^4$.** $a^2b^2$을 $2a^2b^2 - a^2b^2$으로 보고 $A^2 - B^2$ 꼴로 만듭니다.

$$
\begin{aligned}
a^4 + a^2b^2 + b^4 &= (a^4 + 2a^2b^2 + b^4) - a^2b^2 \\
&= (a^2 + b^2)^2 - (ab)^2 \\
&= (a^2 + ab + b^2)(a^2 - ab + b^2)
\end{aligned}
$$
