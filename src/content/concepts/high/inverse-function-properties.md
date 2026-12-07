---
title: 역함수의 성질
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 역함수의 역함수는 원래 함수이고, 함수와 그 역함수를 합성하면 항등함수입니다. 합성함수의 역함수는 각 역함수를 반대 순서로 합성한 것입니다.
formula: '\begin{aligned}&(f^{-1})^{-1} = f \\ &f^{-1} \circ f = I_X,\quad f \circ f^{-1} = I_Y \\ &(g \circ f)^{-1} = f^{-1} \circ g^{-1}\end{aligned}'
formulas:
  - name: 역함수의 역함수
    tex: '(f^{-1})^{-1} = f'
  - name: 함수와 역함수의 합성
    tex: '\begin{aligned}&(f^{-1} \circ f)(x) = x\ (x \in X) \\ &(f \circ f^{-1})(y) = y\ (y \in Y)\end{aligned}'
    note: '$f^{-1} \circ f = I_X$, $f \circ f^{-1} = I_Y$'
  - name: 역함수 판정
    tex: '\begin{aligned}&g \circ f = I_X,\ f \circ g = I_Y \\ &\iff g = f^{-1}\end{aligned}'
    note: '$f : X \to Y$, $g : Y \to X$'
  - name: 합성함수의 역함수
    tex: '(g \circ f)^{-1} = f^{-1} \circ g^{-1}'
  - name: 세 함수의 합성의 역함수
    tex: '(h \circ g \circ f)^{-1} = f^{-1} \circ g^{-1} \circ h^{-1}'
points:
  - '$f : X \to Y$가 일대일대응일 때, 역함수 $f^{-1} : Y \to X$에 대한 성질'
  - '함수 $f$와 그 역함수 $f^{-1}$을 합성하면 항등함수'
  - '$f$와 합성한 결과가 항등함수인 함수는 $f$의 역함수'
  - '합성함수의 역함수는 $f$, $g$, $h$가 모두 일대일대응일 때 성립'
order: 2420
prerequisites: [high/inverse-functions, high/composite-function-properties]
---

## 왜 그럴까?

**① $(f^{-1})^{-1} = f$.** 역함수의 정의에서 $y = f(x) \iff x = f^{-1}(y)$입니다. 같은 정의를 $f^{-1}$에 쓰면 $x = f^{-1}(y) \iff y = (f^{-1})^{-1}(x)$이므로 $(f^{-1})^{-1}(x) = f(x)$입니다.

**② 함수와 역함수의 합성.** $f(x) = y$이면 $f^{-1}(y) = x$이므로 $(f^{-1} \circ f)(x) = f^{-1}(y) = x$입니다. 마찬가지로 $(f \circ f^{-1})(y) = f(x) = y$입니다.

**③ 역함수 판정.** $g = f^{-1}$이면 ②에 의해 성립합니다. 거꾸로 $g \circ f = I_X$이면 $f(x_1) = f(x_2)$일 때 $x_1 = g(f(x_1)) = g(f(x_2)) = x_2$이므로 $f$는 일대일함수이고, $f \circ g = I_Y$이면 모든 $y$에 대하여 $f(g(y)) = y$이므로 치역과 공역이 같습니다. 따라서 $f^{-1}$이 존재하고

$$
\begin{aligned}
g &= g \circ I_Y = g \circ (f \circ f^{-1}) \\
&= (g \circ f) \circ f^{-1} = I_X \circ f^{-1} = f^{-1}
\end{aligned}
$$

**④ 합성함수의 역함수.** 결합법칙을 쓰면

$$
\begin{aligned}
&(g \circ f) \circ (f^{-1} \circ g^{-1}) \\
&= g \circ (f \circ f^{-1}) \circ g^{-1} \\
&= g \circ g^{-1} = I
\end{aligned}
$$

이고, 같은 방법으로 $(f^{-1} \circ g^{-1}) \circ (g \circ f) = I$이므로 ③에 의해 $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$입니다. 세 함수일 때도 같은 방법으로 $(h \circ g \circ f)^{-1} = f^{-1} \circ g^{-1} \circ h^{-1}$입니다.
