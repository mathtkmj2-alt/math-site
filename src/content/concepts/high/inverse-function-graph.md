---
title: 역함수의 그래프
level: high
grade: 공통수학2
category: 함수와 그래프
summary: 함수 y = f(x)의 그래프와 그 역함수 y = f⁻¹(x)의 그래프는 직선 y = x에 대하여 대칭입니다.
formula: 'b = f(a) \iff a = f^{-1}(b)'
formulas:
  - name: 그래프 위의 점
    tex: 'b = f(a) \iff a = f^{-1}(b)'
    note: '점 $(a, b)$가 $y = f(x)$ 위에 있으면 점 $(b, a)$는 $y = f^{-1}(x)$ 위에 있음'
figure: |
  size 250 230
  axes -0.6 4.2 -0.6 4.2
  point q1 0 0 -
  point q2 3.9 3.9 -
  dash q1-q2
  point q3 0 1 -
  point q4 0.14 1.007 -
  point q5 0.28 1.026 -
  point q6 0.42 1.059 -
  point q7 0.56 1.105 -
  point q8 0.7 1.163 -
  point q9 0.84 1.235 -
  point q10 0.98 1.32 -
  point q11 1.12 1.418 -
  point q12 1.26 1.529 -
  point q13 1.4 1.653 -
  point q14 1.54 1.791 -
  point q15 1.68 1.941 -
  point q16 1.82 2.104 -
  point q17 1.96 2.281 -
  point q18 2.1 2.47 -
  point q19 2.24 2.673 -
  point q20 2.38 2.888 -
  point q21 2.52 3.117 -
  point q22 2.66 3.359 -
  point q23 2.8 3.613 -
  seg q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11
  seg q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17 q17-q18 q18-q19
  seg q19-q20 q20-q21 q21-q22 q22-q23
  point q24 1 0 -
  point q25 1.007 0.14 -
  point q26 1.026 0.28 -
  point q27 1.059 0.42 -
  point q28 1.105 0.56 -
  point q29 1.163 0.7 -
  point q30 1.235 0.84 -
  point q31 1.32 0.98 -
  point q32 1.418 1.12 -
  point q33 1.529 1.26 -
  point q34 1.653 1.4 -
  point q35 1.791 1.54 -
  point q36 1.941 1.68 -
  point q37 2.104 1.82 -
  point q38 2.281 1.96 -
  point q39 2.47 2.1 -
  point q40 2.673 2.24 -
  point q41 2.888 2.38 -
  point q42 3.117 2.52 -
  point q43 3.359 2.66 -
  point q44 3.613 2.8 -
  seg q24-q25 q25-q26 q26-q27 q27-q28 q28-q29 q29-q30 q30-q31 q31-q32
  seg q32-q33 q33-q34 q34-q35 q35-q36 q36-q37 q37-q38 q38-q39 q39-q40
  seg q40-q41 q41-q42 q42-q43 q43-q44
  point q45 0.7 1.163 - dot
  point q46 1.163 0.7 - dot
  dash q45-q46
  text 0.35 1.463 "(a, b)"
  text 1.613 0.4 "(b, a)"
  text 2.2 3.95 "y=f(x)"
  text 3.75 2.25 "y=f⁻¹(x)"
  text 4.15 3.7 "y=x"
  caption 직선 y = x에 대하여 대칭
points:
  - '$y = f(x)$의 그래프와 $y = f^{-1}(x)$의 그래프는 **직선 $y = x$에 대하여 대칭**'
  - '$y = f(x)$의 그래프와 직선 $y = x$의 교점은 $y = f(x)$와 $y = f^{-1}(x)$의 그래프의 교점'
  - '두 그래프의 교점이 직선 $y = x$ 밖에 있는 경우도 있음'
order: 2422
prerequisites: [high/inverse-functions, high/reflection]
---

## 왜 $y = x$에 대하여 대칭일까?

함수 $y = f(x)$의 그래프 위의 임의의 점 $(a, b)$에 대하여 $b = f(a)$이고, 역함수의 정의에서 $a = f^{-1}(b)$입니다. 따라서 점 $(b, a)$는 $y = f^{-1}(x)$의 그래프 위에 있습니다. 거꾸로 $(b, a)$가 역함수의 그래프 위에 있으면 $(a, b)$는 $y = f(x)$의 그래프 위에 있습니다.

점 $(a, b)$와 점 $(b, a)$는 직선 $y = x$에 대하여 대칭이므로, 두 그래프는 직선 $y = x$에 대하여 대칭입니다.

## 직선 $y = x$와의 교점

점 $(t, t)$가 $y = f(x)$의 그래프 위에 있으면 $f(t) = t$이므로 $f^{-1}(t) = t$이고, 이 점은 역함수의 그래프 위에도 있습니다. 그래서 $y = f(x)$와 $y = x$의 교점은 두 그래프의 교점입니다.

하지만 그 반대는 항상 성립하지 않습니다. 예를 들어 $f(x) = -x + 1$은 $f^{-1}(x) = -x + 1$로 자기 자신이 역함수이므로, 두 그래프는 직선 $y = x$ 밖의 점에서도 만납니다.
