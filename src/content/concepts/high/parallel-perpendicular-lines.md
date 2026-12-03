---
title: 두 직선의 평행과 수직
level: high
grade: 공통수학2
category: 도형의 방정식
summary: 두 직선은 기울기가 같고 y절편이 다르면 평행하고, 기울기의 곱이 -1이면 수직입니다. 수직 조건은 피타고라스 정리로 이끌어 냅니다.
formula: '\begin{aligned}&\text{평행: } m = m'',\ n \neq n'' \\ &\text{수직: } mm'' = -1 \\ &\text{평행: } \frac{a}{a''} = \frac{b}{b''} \neq \frac{c}{c''} \\ &\text{수직: } aa'' + bb'' = 0\end{aligned}'
formulas:
  - name: 두 직선의 평행 조건
    tex: 'm = m'',\ n \neq n'''
    note: '$y = mx + n$, $y = m''x + n''$'
  - name: 두 직선의 수직 조건
    tex: 'mm'' = -1'
    note: '$y = mx + n$, $y = m''x + n''$'
  - name: 두 직선의 평행 조건 (일반형)
    tex: '\frac{a}{a''} = \frac{b}{b''} \neq \frac{c}{c''}'
    note: '$ax + by + c = 0$, $a''x + b''y + c'' = 0$ (분모가 0이 아닐 때)'
  - name: 두 직선의 수직 조건 (일반형)
    tex: 'aa'' + bb'' = 0'
    note: '$ax + by + c = 0$, $a''x + b''y + c'' = 0$'
points:
  - '$m = m''$, $n = n''$이면 두 직선은 **일치**'
order: 2006
prerequisites: [high/line-equation, high/distance-formula, middle/pythagorean-theorem]
---

## 조건

두 직선 $y = mx + n$, $y = m'x + n'$에 대하여

- **평행**: $m = m'$, $n \neq n'$
- **일치**: $m = m'$, $n = n'$
- **수직**: $mm' = -1$

일반형 $ax + by + c = 0$, $a'x + b'y + c' = 0$으로 주어지면

- **평행**: $\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}$ (분모가 0이 아닐 때)
- **수직**: $aa' + bb' = 0$

## 왜 그럴까? (평행 조건)

**1단계.** 두 직선의 교점은 두 식을 동시에 만족하는 점이므로 $mx + n = m'x + n'$의 해가 교점의 $x$좌표입니다. 정리하면

$$
(m - m')x = n' - n
$$

**2단계.** $m \neq m'$이면 $x = \dfrac{n' - n}{m - m'}$ 하나로 정해지므로 두 직선은 한 점에서 만납니다.

**3단계.** $m = m'$이면 좌변이 0이 됩니다. 이때 $n \neq n'$이면 $0 = n' - n \neq 0$이 되어 해가 없으므로 만나지 않습니다(평행). $n = n'$이면 모든 $x$가 해이므로 두 직선은 일치합니다.

## 유도 과정 (수직 조건)

$m \neq 0$, $m' \neq 0$이라고 합시다. (기울기가 0인 가로 직선과 수직인 직선은 세로 직선 $x = k$이므로 기울기로 나타낼 수 없습니다.)

**1단계. 원점을 지나는 직선으로 옮깁니다.** 직선을 평행하게 옮겨도 기울기와 두 직선이 이루는 각은 변하지 않습니다. 그래서 두 직선 $y = mx$, $y = m'x$가 수직일 조건만 구하면 됩니다.

**2단계. 각 직선 위에 점을 하나씩 잡습니다.** $x = 1$일 때의 점을 잡으면 $P(1, m)$, $Q(1, m')$입니다. 두 직선이 수직이라는 것은 $\angle POQ = 90^\circ$라는 뜻입니다.

**3단계. 피타고라스 정리와 그 역을 씁니다.** $\triangle POQ$에서 $\angle POQ = 90^\circ$인 것과 $\overline{OP}^2 + \overline{OQ}^2 = \overline{PQ}^2$인 것은 같은 말입니다. 두 점 사이의 거리 공식으로 각각 구하면

$$
\begin{aligned}
\overline{OP}^2 &= 1 + m^2 \\
\overline{OQ}^2 &= 1 + m'^2 \\
\overline{PQ}^2 &= (m - m')^2
\end{aligned}
$$

**4단계. 식을 정리합니다.**

$$
\begin{aligned}
2 + m^2 + m'^2 &= m^2 - 2mm' + m'^2 \\
2 &= -2mm' \\
mm' &= -1
\end{aligned}
$$

모든 단계가 '같은 말'로 이어졌으므로, 수직이면 $mm' = -1$이고 거꾸로 $mm' = -1$이면 수직입니다.

**5단계. 일반형으로 바꿉니다.** $b, b' \neq 0$이면 기울기는 $-\dfrac{a}{b}$, $-\dfrac{a'}{b'}$이므로

$$
\left(-\frac{a}{b}\right)\left(-\frac{a'}{b'}\right) = -1 \iff aa' + bb' = 0
$$

이 식은 한 직선이 가로, 다른 직선이 세로인 경우(예: $b' = 0$, $a = 0$)에도 그대로 맞으므로 일반형에서는 $aa' + bb' = 0$ 하나로 기억하면 편합니다.

## 예시

**예시 1.** 점 $(1, 2)$를 지나고 직선 $y = 2x + 1$에 수직인 직선의 기울기 $m'$은 $2m' = -1$에서 $m' = -\dfrac{1}{2}$입니다.

$$
y - 2 = -\frac{1}{2}(x - 1) \ \Rightarrow \ y = -\frac{1}{2}x + \frac{5}{2}
$$

**예시 2.** 두 직선 $2x + ay - 1 = 0$, $x + 3y + 2 = 0$에 대하여

- 평행하려면 $\dfrac{2}{1} = \dfrac{a}{3} \neq \dfrac{-1}{2}$이어야 하므로 $a = 6$입니다.
- 수직이려면 $2 \times 1 + a \times 3 = 0$이므로 $a = -\dfrac{2}{3}$입니다.

## 자주 하는 실수

- 수직 조건을 $m = -m'$로 착각하는 경우가 많습니다. 기울기가 2인 직선에 수직인 직선의 기울기는 $-2$가 아니라 $-\dfrac{1}{2}$입니다.
- 평행 조건에서 $y$절편이 다르다는 조건을 빠뜨리면 일치하는 경우까지 포함하게 됩니다.
