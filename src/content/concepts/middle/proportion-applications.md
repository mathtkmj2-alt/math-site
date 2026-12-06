---
title: 정비례·반비례 관계식 구하기와 활용
level: middle
grade: 중1
category: 좌표평면과 그래프
summary: 그래프가 지나는 한 점 (p, q)를 대입하면 정비례 y = ax에서는 a = q/p, 반비례 y = a/x에서는 a = pq로 관계식을 구합니다. 두 그래프의 교점은 두 관계식을 모두 만족하고, 실생활 문제는 변수를 정해 관계식을 세운 뒤 값을 대입하여 풉니다.
formula: '\begin{aligned}&y = ax \text{가 } (p,\ q)\text{를 지남} \Rightarrow a = \dfrac{q}{p} \\ &y = \dfrac{a}{x} \text{가 } (p,\ q)\text{를 지남} \Rightarrow a = pq\end{aligned}'
formulas:
  - name: 그래프 위의 점
    tex: 'q = ap\ \ \text{또는}\ \ q = \dfrac{a}{p}'
    note: '점 $(p, q)$가 $y = ax$ 또는 $y = \frac{a}{x}$의 그래프 위에 있을 때, $x = p$, $y = q$를 대입'
  - name: 정비례 관계식 구하기
    tex: 'a = \dfrac{q}{p}'
    note: '$y = ax$의 그래프가 원점이 아닌 점 $(p, q)$를 지날 때'
  - name: 반비례 관계식 구하기
    tex: 'a = pq'
    note: '$y = \frac{a}{x}$의 그래프가 점 $(p, q)$를 지날 때'
  - name: 두 그래프의 교점
    tex: 'q = ap,\quad q = \dfrac{b}{p}'
    note: '$y = ax$와 $y = \frac{b}{x}$의 그래프가 점 $(p, q)$에서 만날 때 두 식을 모두 만족'
points:
  - '그래프가 어떤 점을 지난다 ⇔ 그 점의 좌표를 관계식에 대입하면 등식이 성립'
  - '**활용 문제 풀이 순서**: ① 변하는 두 양을 변수 $x$, $y$로 정함 ② $x$와 $y$ 사이의 관계식 $y = ax$ 또는 $y = \frac{a}{x}$를 세움 ③ 주어진 값을 대입하여 답을 구함 ④ 답이 문제의 조건에 맞는지 확인'
  - '$y = ax$와 $y = \frac{b}{x}$의 그래프가 만나는 점은 원점에 대칭인 두 점'
order: 156
prerequisites: [middle/direct-proportion-graph, middle/inverse-proportion-graph]
figure: |
  size 260 260
  axes -5.6 5.6 -5.6 5.6
  point H1 0.8 5.0 -
  point H2 0.9 4.444 -
  point H3 1.0 4.0 -
  point H4 1.15 3.478 -
  point H5 1.35 2.963 -
  point H6 1.6 2.5 -
  point H7 2.0 2.0 -
  point H8 2.5 1.6 -
  point H9 3.2 1.25 -
  point H10 4.0 1.0 -
  point H11 5.0 0.8 ne "y=4/x"
  seg H1-H2 H2-H3 H3-H4 H4-H5 H5-H6 H6-H7 H7-H8 H8-H9 H9-H10 H10-H11
  point J1 -0.8 -5.0 -
  point J2 -0.9 -4.444 -
  point J3 -1.0 -4.0 -
  point J4 -1.15 -3.478 -
  point J5 -1.35 -2.963 -
  point J6 -1.6 -2.5 -
  point J7 -2.0 -2.0 -
  point J8 -2.5 -1.6 -
  point J9 -3.2 -1.25 -
  point J10 -4.0 -1.0 -
  point J11 -5.0 -0.8 -
  seg J1-J2 J2-J3 J3-J4 J4-J5 J5-J6 J6-J7 J7-J8 J8-J9 J9-J10 J10-J11
  point L1 -5 -5 -
  point L2 5 5 n "y=x"
  seg L1-L2
  caption 교점 P(2, 2), Q(−2, −2)
  point P 2 2 e dot
  point Q -2 -2 w dot
---

## 관계식 구하기

**정비례.** $y = ax$의 그래프가 원점이 아닌 점 $(p, q)$를 지나면 $x = p$, $y = q$를 대입하여 $q = ap$, 따라서 $a = \dfrac{q}{p}$입니다. 예를 들어 그래프가 점 $(3, -6)$을 지나면 $a = \dfrac{-6}{3} = -2$이므로 $y = -2x$입니다.

**반비례.** $y = \dfrac{a}{x}$의 그래프가 점 $(p, q)$를 지나면 $q = \dfrac{a}{p}$의 양변에 $p$를 곱하여 $a = pq$입니다. 예를 들어 그래프가 점 $(-2, 5)$를 지나면 $a = (-2) \times 5 = -10$이므로 $y = -\dfrac{10}{x}$입니다.

## 두 그래프의 교점

$y = ax$와 $y = \dfrac{b}{x}$의 그래프가 점 $(p, q)$에서 만나면 이 점은 두 그래프 위에 모두 있으므로 두 관계식에 각각 대입한 등식이 모두 성립합니다.

맨 위 그림에서 $y = x$와 $y = \dfrac{4}{x}$는 $x = \dfrac{4}{x}$, 즉 $x^2 = 4$인 $x = 2$, $x = -2$에서 만나므로 교점은 $\mathrm{P}(2, 2)$, $\mathrm{Q}(-2, -2)$입니다. 두 그래프가 모두 원점에 대칭이므로 교점도 원점에 대칭입니다.

## 활용

변하는 두 양 사이의 관계가 정비례인지 반비례인지 먼저 판단합니다.

- 한쪽이 2배, 3배가 될 때 다른 쪽도 2배, 3배 → $y = ax$
- 두 양의 곱이 일정 → $y = \dfrac{a}{x}$

그다음 관계식을 세우고, 주어진 $x$ 또는 $y$의 값을 대입합니다. 예를 들어 1분에 3 L씩 물을 넣을 때 $x$분 동안 넣은 물의 양 $y$ L는 $y = 3x$이고, 60 L를 채우는 데 걸리는 시간은 $60 = 3x$에서 $x = 20$(분)입니다. 또 60 L 물통을 1분에 $x$ L씩 채우는 데 걸리는 시간 $y$분은 $xy = 60$에서 $y = \dfrac{60}{x}$입니다.
