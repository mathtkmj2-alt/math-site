---
title: 제곱근의 뜻과 표현
level: middle
grade: 중3
category: 실수와 그 계산
summary: 제곱해서 a가 되는 수를 a의 제곱근이라 합니다. 양수의 제곱근은 양수와 음수 두 개이고, 근호 √를 써서 √a, -√a로 나타냅니다.
formula: '\begin{aligned}&x^2 = a \iff x = \pm\sqrt{a} \quad (a > 0) \\ &\sqrt{0} = 0\end{aligned}'
formulas:
  - name: 제곱근의 뜻
    tex: 'x^2 = a \;\Rightarrow\; x\text{는 } a\text{의 제곱근}'
    note: '$a \ge 0$'
  - name: 양수 $a$의 제곱근
    tex: 'x^2 = a \iff x = \pm\sqrt{a}'
    note: '$a > 0$. 양의 제곱근 $\sqrt{a}$, 음의 제곱근 $-\sqrt{a}$'
  - name: 0의 제곱근
    tex: '\sqrt{0} = 0'
  - name: 근호 안이 제곱인 수
    tex: '\sqrt{k^2} = k'
    note: '$k > 0$. 예) $16$의 제곱근은 $\pm\sqrt{16} = \pm 4$'
points:
  - '**제곱근**: 제곱하여 $a$가 되는 수. 즉 $x^2 = a$일 때 $x$를 $a$의 제곱근이라 함'
  - '**제곱근의 개수**: 양수는 2개(절댓값이 같고 부호가 다름), 0은 1개(0), 음수는 없음'
  - '**근호**: 기호 $\sqrt{\phantom{a}}$. $\sqrt{a}$는 "제곱근 $a$" 또는 "루트 $a$"라고 읽음'
  - '$\sqrt{a}$와 $-\sqrt{a}$를 한꺼번에 $\pm\sqrt{a}$로 씀 ("플러스 마이너스 루트 $a$")'
  - '**$a$의 제곱근** $= \pm\sqrt{a}$ (두 개), **제곱근 $a$** $= \sqrt{a}$ (양의 제곱근 하나) ($a > 0$)'
  - '넓이가 $a$인 정사각형의 한 변의 길이는 $\sqrt{a}$'
order: 300
figure: |
  caption 넓이가 a인 정사각형의 한 변의 길이는 √a
  point A 0 3 -
  point B 0 0 -
  point C 3 0 -
  point D 3 3 -
  poly A-B-C-D
  right A B C
  label B-C "√a"
  label A-B "√a"
  text 1.5 1.5 "넓이 a"
prerequisites: [middle/exponent-laws]
---

## 개념

$x^2 = a$일 때 $x$를 $a$의 **제곱근**이라고 합니다.

- **양수**의 제곱근은 양수 하나와 음수 하나, 모두 두 개입니다. 절댓값이 같은 두 수는 제곱이 같기 때문입니다. 예) $6^2 = (-6)^2 = 36$이므로 36의 제곱근은 $6$, $-6$
- **0**의 제곱근은 0 하나뿐입니다. 제곱해서 0이 되는 수는 0뿐입니다.
- **음수**의 제곱근은 없습니다. 양수든 음수든 제곱하면 0 이상이 되기 때문입니다.

## 근호로 나타내기

양수 $a$의 두 제곱근 중 양수를 **양의 제곱근**, 음수를 **음의 제곱근**이라 하고, 근호를 써서

$$
\text{양의 제곱근 } \sqrt{a}, \qquad \text{음의 제곱근 } -\sqrt{a}
$$

로 나타냅니다. 근호 안이 어떤 수의 제곱이면 근호 없이 쓸 수 있습니다. 예) $\pm\sqrt{49} = \pm 7$, $\pm\sqrt{0.04} = \pm 0.2$

"$a$의 제곱근"은 두 수 $\pm\sqrt{a}$이고, "제곱근 $a$"는 $\sqrt{a}$ 하나입니다. 예) 7의 제곱근은 $\pm\sqrt{7}$, 제곱근 7은 $\sqrt{7}$

## 넓이와 제곱근

넓이가 $a$인 정사각형의 한 변의 길이를 $x$라 하면 $x^2 = a$이고 $x > 0$이므로 $x = \sqrt{a}$입니다. 마찬가지로 직각을 낀 두 변이 1, 2인 직각삼각형의 빗변 $x$는 피타고라스 정리로 $x^2 = 1^2 + 2^2 = 5$이므로 $x = \sqrt{5}$입니다.
