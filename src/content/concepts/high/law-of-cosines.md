---
title: 코사인법칙
level: high
grade: 대수
category: 삼각함수
summary: 두 변과 그 끼인각을 알면 나머지 한 변을, 세 변을 알면 각을 구할 수 있습니다. 피타고라스 정리를 모든 삼각형으로 넓힌 식입니다.
formula: '\begin{aligned}&a^2 = b^2 + c^2 - 2bc\cos A \\ &c^2 = a^2 + b^2 - 2ab\cos C \\ &\cos C = \frac{a^2 + b^2 - c^2}{2ab}\end{aligned}'
formulas:
  - name: 코사인법칙
    tex: '\begin{aligned}&a^2 = b^2 + c^2 - 2bc\cos A \\ &c^2 = a^2 + b^2 - 2ab\cos C\end{aligned}'
  - name: 코사인법칙의 변형 (각 구하기)
    tex: '\cos C = \frac{a^2 + b^2 - c^2}{2ab}'
points:
  - '$A, B, C$는 세 각, $a, b, c$는 각각의 대변의 길이. $b^2$도 같은 꼴'
  - '$c^2 < a^2 + b^2 \iff C$는 예각'
  - '$c^2 = a^2 + b^2 \iff C = 90^\circ$'
  - '$c^2 > a^2 + b^2 \iff C$는 둔각'
order: 3024
prerequisites: [high/trig-functions, high/distance-formula, middle/pythagorean-theorem]
---

## 공식

삼각형 $ABC$에서 세 각의 크기를 $A,\ B,\ C$, 그 대변의 길이를 각각 $a,\ b,\ c$라 하면

$$
\begin{aligned}
a^2 &= b^2 + c^2 - 2bc\cos A \\
b^2 &= c^2 + a^2 - 2ca\cos B \\
c^2 &= a^2 + b^2 - 2ab\cos C
\end{aligned}
$$

이것을 **코사인법칙**이라고 합니다. 각을 구할 때는 이항하여 다음처럼 씁니다.

$$
\cos C = \frac{a^2 + b^2 - c^2}{2ab}
$$

## 유도 과정 (좌표 이용)

**1단계. 좌표 잡기.** 꼭짓점 $C$를 원점에, 꼭짓점 $B$를 $x$축의 양의 부분에 두면 $C(0,\ 0)$, $B(a,\ 0)$입니다.

**2단계. 점 $A$의 좌표.** 점 $A$는 원점에서 거리가 $b$이고, $x$축의 양의 방향과 이루는 각이 $C$인 동경 위에 있습니다. 삼각함수의 정의에 따라

$$
A(b\cos C,\ b\sin C)
$$

$C$가 둔각이면 $\cos C < 0$이어서 $A$가 $y$축 왼쪽에 놓이지만, 이 좌표는 그대로 맞습니다. 이것이 좌표를 쓰는 방법의 장점입니다.

**3단계. 두 점 사이의 거리.** $c = AB$이므로 거리 공식에서

$$
c^2 = (b\cos C - a)^2 + (b\sin C)^2
$$

**4단계. 전개.**

$$
\begin{aligned}
c^2 &= b^2\cos^2 C - 2ab\cos C + a^2 \\
&\quad + b^2\sin^2 C
\end{aligned}
$$

**5단계. $\sin^2 C + \cos^2 C = 1$ 이용.** $b^2\cos^2 C + b^2\sin^2 C = b^2$이므로

$$
c^2 = a^2 + b^2 - 2ab\cos C
$$

꼭짓점의 역할을 바꾸면 나머지 두 식도 같은 방법으로 얻습니다.

**6단계. 피타고라스 정리와의 관계.** $C = 90^\circ$이면 $\cos C = 0$이므로 $c^2 = a^2 + b^2$가 되어 피타고라스 정리와 같습니다. 즉 $-2ab\cos C$는 직각에서 벗어난 만큼을 고쳐 주는 항입니다.

> 참고: 꼭짓점 $A$에서 변 $BC$에 수선을 내려 $a = b\cos C + c\cos B$를 얻고(정사영 이용), 이것으로 코사인법칙을 유도할 수도 있습니다.

## 각의 종류 판별

$\cos C$의 부호는 분자 $a^2 + b^2 - c^2$의 부호와 같습니다.

- $c^2 < a^2 + b^2 \iff C$는 예각
- $c^2 = a^2 + b^2 \iff C = 90^\circ$
- $c^2 > a^2 + b^2 \iff C$는 둔각

## 예시

**예 1. 변 구하기.** $a = 3,\ b = 5,\ C = 120^\circ$일 때

$$
\begin{aligned}
c^2 &= 9 + 25 - 2 \times 3 \times 5 \times \left(-\tfrac{1}{2}\right) \\
&= 34 + 15 = 49
\end{aligned}
$$

이므로 $c = 7$입니다.

**예 2. 각 구하기.** $a = 7,\ b = 3,\ c = 5$일 때

$$
\cos A = \frac{3^2 + 5^2 - 7^2}{2 \times 3 \times 5} = \frac{-15}{30} = -\frac{1}{2}
$$

이므로 $A = 120^\circ$입니다.

**예 3. 실생활.** 한 지점 $C$에서 두 건물 $A$, $B$까지의 거리가 각각 $80\,\text{m}$, $50\,\text{m}$이고 $\angle ACB = 60^\circ$일 때

$$
\begin{aligned}
AB^2 &= 80^2 + 50^2 - 2 \times 80 \times 50 \times \tfrac{1}{2} \\
&= 6400 + 2500 - 4000 = 4900
\end{aligned}
$$

이므로 두 건물 사이의 거리는 $70\,\text{m}$입니다.

## 자주 하는 실수

- $\cos C$의 $C$는 구하려는 변 $c$의 **맞은편 각**이어야 합니다. 즉 두 변 $a$, $b$의 **끼인각**입니다.
- 둔각이면 $\cos C < 0$이어서 $-2ab\cos C$가 **더해지는** 효과가 납니다. 부호를 놓치지 않도록 합니다.
