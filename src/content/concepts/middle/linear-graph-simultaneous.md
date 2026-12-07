---
title: 연립일차방정식의 해와 그래프
level: middle
grade: 중2
category: 일차함수
summary: 연립일차방정식의 해는 두 일차방정식의 그래프의 교점의 좌표와 같습니다. 두 그래프가 한 점에서 만나면 해가 한 쌍, 평행하면 해가 없고, 일치하면 해가 무수히 많습니다.
formula: '\begin{aligned}&\begin{cases} ax + by + c = 0 \\ a''x + b''y + c'' = 0 \end{cases} \text{의 해 } x = p,\ y = q \\ &\iff \text{두 그래프의 교점 } (p,\ q)\end{aligned}'
formulas:
  - name: 연립방정식의 해와 교점
    tex: '(\text{해 } x = p,\ y = q) \iff (\text{교점 } (p,\ q))'
  - name: 한 점에서 만남 (해가 한 쌍)
    tex: '\dfrac{a}{a''} \neq \dfrac{b}{b''}'
    note: '기울기가 다름'
  - name: 평행 (해가 없음)
    tex: '\dfrac{a}{a''} = \dfrac{b}{b''} \neq \dfrac{c}{c''}'
    note: '기울기는 같고 $y$절편은 다름'
  - name: 일치 (해가 무수히 많음)
    tex: '\dfrac{a}{a''} = \dfrac{b}{b''} = \dfrac{c}{c''}'
    note: '기울기와 $y$절편이 각각 같음'
figure: |
  size 260 220
  axes -1 5 -1 4.5
  point P 2 2 - dot
  text 2.15 2.6 "(p, q)"
  point L0 -0.5 4.5 -
  point L1 4.2 -0.2 -
  point M0 -0.8 0.6 -
  point M1 4.8 3.4 -
  point Px 2 0 s "p"
  point Py 0 2 w "q"
  seg L0-L1 M0-M1
  dash P-Px P-Py
  caption 두 직선의 교점의 좌표가 연립방정식의 해
points:
  - '연립방정식의 해는 두 일차방정식을 **동시에** 만족하므로 두 그래프 위에 모두 있는 점, 즉 **교점**의 좌표'
  - '두 일차방정식을 $y = (\text{일차식})$ 꼴로 바꾸어 기울기와 $y$절편을 비교하면 해의 개수를 알 수 있음'
order: 391
prerequisites: [middle/linear-function-equation, middle/linear-function-parallel, middle/simultaneous-special-solutions]
---

## 개념

연립일차방정식

$$
\begin{cases}
ax + by + c = 0 \\
a'x + b'y + c' = 0
\end{cases}
$$

의 해 $x = p$, $y = q$는 두 방정식을 모두 만족합니다. 따라서 점 $(p, q)$는 두 그래프 위에 모두 있고, 두 그래프의 **교점**입니다. 거꾸로 교점의 좌표는 두 방정식을 모두 만족하므로 연립방정식의 해입니다.

## 해의 개수와 두 그래프의 위치 관계

두 방정식을 $y$에 대하여 풀면($b \neq 0$, $b' \neq 0$)

$$
y = -\frac{a}{b}x - \frac{c}{b}, \qquad y = -\frac{a'}{b'}x - \frac{c'}{b'}
$$

| 두 그래프의 위치 | 교점 | 해 | 계수의 조건 |
|---|---|---|---|
| 한 점에서 만남 | 1개 | 한 쌍 | $\dfrac{a}{a'} \neq \dfrac{b}{b'}$ |
| 평행 | 없음 | 없음 | $\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}$ |
| 일치 | 무수히 많음 | 무수히 많음 | $\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}$ |

**계수의 조건이 나오는 이유.** 기울기가 같다는 것은 $\dfrac{a}{b} = \dfrac{a'}{b'}$, 즉 $\dfrac{a}{a'} = \dfrac{b}{b'}$입니다. 이때 $y$절편까지 같으면 $\dfrac{c}{b} = \dfrac{c'}{b'}$, 즉 $\dfrac{b}{b'} = \dfrac{c}{c'}$이므로 세 비가 모두 같아집니다. 이 경우 한 방정식의 양변에 같은 수를 곱하면 다른 방정식이 되어 두 그래프가 일치합니다.
