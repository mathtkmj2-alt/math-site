---
title: 세제곱이 나오는 곱셈 공식
level: high
grade: 공통수학1
category: 다항식
summary: 완전세제곱식, 세제곱의 합과 차가 되는 곱, a³+b³+c³−3abc가 되는 곱, a⁴+a²b²+b⁴가 되는 곱 등 고등학교에서 새로 배우는 곱셈 공식입니다.
formula: '\begin{aligned}&(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3 \\ &(a \pm b)(a^2 \mp ab + b^2) = a^3 \pm b^3\end{aligned}'
formulas:
  - name: 완전세제곱식 (합)
    tex: '(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3'
  - name: 완전세제곱식 (차)
    tex: '(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3'
  - name: 세제곱의 합이 되는 곱
    tex: '(a + b)(a^2 - ab + b^2) = a^3 + b^3'
  - name: 세제곱의 차가 되는 곱
    tex: '(a - b)(a^2 + ab + b^2) = a^3 - b^3'
  - name: '$a^3+b^3+c^3-3abc$가 되는 곱'
    tex: '\begin{aligned}&(a+b+c)(a^2+b^2+c^2-ab-bc-ca) \\ &= a^3 + b^3 + c^3 - 3abc\end{aligned}'
  - name: '$a^4+a^2b^2+b^4$가 되는 곱'
    tex: '\begin{aligned}&(a^2+ab+b^2)(a^2-ab+b^2) \\ &= a^4 + a^2b^2 + b^4\end{aligned}'
order: 1008
prerequisites: [high/expansion-formulas]
---

## 유도 과정

**완전세제곱식.** $(a+b)^3 = (a+b)(a+b)^2$이므로

$$
\begin{aligned}
&(a+b)(a^2 + 2ab + b^2) \\
&= a^3 + 2a^2b + ab^2 + a^2b + 2ab^2 + b^3 \\
&= a^3 + 3a^2b + 3ab^2 + b^3
\end{aligned}
$$

$(a-b)^3$은 이 식의 $b$ 자리에 $-b$를 넣으면 됩니다. $b$의 홀수제곱이 들어 있는 항만 부호가 바뀝니다.

**세제곱의 합과 차.** 전개하면 가운데 항들이 서로 지워집니다.

$$
\begin{aligned}
&(a+b)(a^2 - ab + b^2) \\
&= a^3 - a^2b + ab^2 + a^2b - ab^2 + b^3 \\
&= a^3 + b^3
\end{aligned}
$$

$(a-b)(a^2+ab+b^2) = a^3 - b^3$도 같은 방법으로 얻습니다.

**$a^3+b^3+c^3-3abc$.** 둘째 괄호에 $a$, $b$, $c$를 차례로 곱해 더하면 $a^3$, $b^3$, $c^3$과 $-abc$ 세 개를 뺀 나머지 항은 모두 짝을 지어 지워집니다. 예를 들어 $a \times b^2$과 $b \times (-ab)$, $a \times (-ab)$와 $b \times a^2$이 서로 지워집니다. 따라서 결과는 $a^3 + b^3 + c^3 - 3abc$입니다.

**$a^4+a^2b^2+b^4$.** $a^2 + b^2$을 한 덩어리로 보고 합과 차의 곱 공식을 씁니다.

$$
\begin{aligned}
&\{(a^2+b^2) + ab\}\{(a^2+b^2) - ab\} \\
&= (a^2+b^2)^2 - (ab)^2 \\
&= a^4 + 2a^2b^2 + b^4 - a^2b^2 \\
&= a^4 + a^2b^2 + b^4
\end{aligned}
$$
