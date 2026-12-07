---
title: 선분의 외분점
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 선분 AB의 연장선 위에서 AP:BP = m:n인 점 P를 외분점이라 합니다. 좌표는 내분점 공식의 더하기를 빼기로 바꾼 꼴이며, 교육과정 밖의 보충 내용입니다.
formula: '\text{P}\left(\frac{mx_2 - nx_1}{m-n},\ \frac{my_2 - ny_1}{m-n}\right)'
formulas:
  - name: 수직선 위의 외분점
    tex: '\text{P}\left(\frac{mx_2 - nx_1}{m-n}\right)'
    note: '$\text{A}(x_1)$, $\text{B}(x_2)$, $m > 0$, $n > 0$, $m \neq n$'
  - name: 좌표평면 위의 외분점
    tex: '\text{P}\left(\frac{mx_2 - nx_1}{m-n},\ \frac{my_2 - ny_1}{m-n}\right)'
    note: '$\text{A}(x_1, y_1)$, $\text{B}(x_2, y_2)$, $m > 0$, $n > 0$, $m \neq n$'
figure: |
  size 280 150
  point A 0 1.6 - dot
  point B 4 1.6 - dot
  point P 6 1.6 - dot
  seg A-P
  text 0 2.05 "A"
  text 4 2.05 "B"
  text 6 2.05 "P"
  text 3 1.15 "m"
  text 5 1.15 "n"
  text -1.4 1.6 "m > n"
  point A2 0 0 - dot
  point B2 4 0 - dot
  point P2 -2 0 - dot
  seg P2-B2
  text 0 0.45 "A"
  text 4 0.45 "B"
  text -2 0.45 "P"
  text -3.3 0 "m < n"
  text -1 -0.45 "m"
  text 1 -0.45 "n"
  caption P는 선분 AB의 연장선 위에 있다
points:
  - '**외분**: 선분 AB의 연장선 위의 점 P가 $\overline{\text{AP}} : \overline{\text{BP}} = m : n$ $(m > 0,\ n > 0,\ m \neq n)$을 만족할 때, P는 선분 AB를 $m : n$으로 외분한다고 하고 P를 **외분점**이라 함'
  - '$m > n$이면 P는 B 쪽 연장선 위에, $m < n$이면 P는 A 쪽 연장선 위에 있음'
  - '선분 AB를 $1 : 1$로 외분하는 점은 없으므로 $m \neq n$인 경우만 생각함'
order: 2004
prerequisites: [high/section-formula]
---

> 참고: 선분의 외분점은 2022 개정 교육과정에서 다루지 않는 보충 내용입니다.

## 유도 과정 (수직선)

외분점을 $\text{P}(x)$라 합니다.

**1단계 ($m > n$).** P는 B 쪽 연장선 위에 있고 $\overline{\text{AB}} : \overline{\text{BP}} = (m - n) : n$이므로, B는 선분 AP를 $(m - n) : n$으로 내분하는 점입니다. 내분점 공식에서

$$
\begin{aligned}
x_2 &= \frac{(m - n)x + nx_1}{m} \\
x &= \frac{mx_2 - nx_1}{m - n}
\end{aligned}
$$

**2단계 ($m < n$).** P는 A 쪽 연장선 위에 있고, A는 선분 PB를 $m : (n - m)$으로 내분하는 점입니다.

$$
\begin{aligned}
x_1 &= \frac{mx_2 + (n - m)x}{n} \\
x &= \frac{nx_1 - mx_2}{n - m} = \frac{mx_2 - nx_1}{m - n}
\end{aligned}
$$

두 경우 모두 같은 식이 나옵니다.

## 좌표평면

내분점과 마찬가지로 세 점 A, B, P에서 $x$축, $y$축에 내린 수선의 발도 같은 비로 외분되므로, $x$좌표와 $y$좌표에 각각 수직선의 공식을 쓰면 됩니다.
