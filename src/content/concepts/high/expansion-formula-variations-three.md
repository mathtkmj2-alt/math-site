---
title: 세 문자의 곱셈 공식의 변형
level: high
grade: 공통수학1
category: 다항식
summary: a+b+c, ab+bc+ca, abc를 알 때 세 문자의 제곱의 합과 세제곱의 합을 구하는 공식, 그리고 a²+b²+c²±(ab+bc+ca)를 완전제곱식의 합으로 나타내는 공식입니다.
formula: '\begin{aligned}&a^2 + b^2 + c^2 \\ &= (a+b+c)^2 - 2(ab+bc+ca) \\ &a^3+b^3+c^3 \\ &= (a+b+c) \\ &\quad \times (a^2+b^2+c^2-ab-bc-ca) \\ &\quad + 3abc\end{aligned}'
formulas:
  - name: 세 문자의 제곱의 합
    tex: '\begin{aligned}&a^2 + b^2 + c^2 \\ &= (a+b+c)^2 - 2(ab+bc+ca)\end{aligned}'
  - name: 차의 제곱의 합으로 나타내기
    tex: '\begin{aligned}&a^2+b^2+c^2-ab-bc-ca \\ &= \frac{1}{2}\{(a-b)^2+(b-c)^2+(c-a)^2\}\end{aligned}'
  - name: 합의 제곱의 합으로 나타내기
    tex: '\begin{aligned}&a^2+b^2+c^2+ab+bc+ca \\ &= \frac{1}{2}\{(a+b)^2+(b+c)^2+(c+a)^2\}\end{aligned}'
  - name: 세 문자의 세제곱의 합
    tex: '\begin{aligned}&a^3+b^3+c^3 \\ &= (a+b+c) \\ &\quad \times (a^2+b^2+c^2-ab-bc-ca) \\ &\quad + 3abc\end{aligned}'
order: 1012
prerequisites: [high/expansion-formula-variations]
---

## 유도 과정

**세 문자의 제곱의 합.** $(a+b+c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca$에서 $2ab + 2bc + 2ca$를 이항합니다.

**차의 제곱의 합.** 좌변을 2배 한 뒤 $\dfrac{1}{2}$을 곱하고, 항을 둘씩 짝 지어 완전제곱식으로 묶습니다.

$$
\begin{aligned}
&a^2+b^2+c^2-ab-bc-ca \\
&= \frac{1}{2}(2a^2+2b^2+2c^2-2ab-2bc-2ca) \\
&= \frac{1}{2}\{(a^2-2ab+b^2) \\
&\qquad + (b^2-2bc+c^2) + (c^2-2ca+a^2)\} \\
&= \frac{1}{2}\{(a-b)^2+(b-c)^2+(c-a)^2\}
\end{aligned}
$$

합의 제곱의 합으로 나타내는 공식도 부호만 바꾸어 같은 방법으로 얻습니다.

**세 문자의 세제곱의 합.** 곱셈 공식

$$
\begin{aligned}
&(a+b+c) \\
&\quad \times (a^2+b^2+c^2-ab-bc-ca) \\
&= a^3+b^3+c^3-3abc
\end{aligned}
$$

에서 $-3abc$를 이항합니다.
