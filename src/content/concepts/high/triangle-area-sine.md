---
title: 삼각형의 넓이 공식
level: high
grade: 대수
category: 삼각함수
summary: 두 변의 길이와 그 끼인각을 알면 삼각형의 넓이는 ½ab sin C입니다. 끼인각이 둔각이어도 그대로 성립합니다.
formula: '\begin{aligned}&S = \frac{1}{2}ab\sin C = \frac{1}{2}bc\sin A \\ &\phantom{S} = \frac{1}{2}ca\sin B = \frac{abc}{4R}\end{aligned}'
formulas:
  - name: 삼각형의 넓이 (두 변과 끼인각)
    tex: '\begin{aligned}&S = \frac{1}{2}ab\sin C = \frac{1}{2}bc\sin A \\ &\phantom{S} = \frac{1}{2}ca\sin B\end{aligned}'
  - name: 삼각형의 넓이 (외접원의 반지름)
    tex: 'S = \frac{abc}{4R}'
points:
  - '두 변의 길이와 그 **끼인각**을 알 때. $R$은 외접원의 반지름'
  - '세 변을 알면 코사인법칙으로 $\cos C$, $\sin C = \sqrt{1 - \cos^2 C}$를 구해 넣음'
  - '평행사변형(이웃한 두 변 $a, b$, 끼인각 $\theta$)의 넓이는 $ab\sin\theta$'
order: 3026
prerequisites: [high/law-of-sines, high/law-of-cosines, middle/triangle-area-trig]
---

## 공식

삼각형 $ABC$에서 두 변의 길이 $a,\ b$와 그 끼인각 $C$를 알 때, 넓이 $S$는

$$
\begin{aligned}
S &= \frac{1}{2}ab\sin C \\
&= \frac{1}{2}bc\sin A = \frac{1}{2}ca\sin B
\end{aligned}
$$

입니다. 어느 두 변과 그 끼인각을 쓰든 같은 넓이가 나옵니다.

## 유도 과정

변 $BC$(길이 $a$)를 밑변으로 보고, 꼭짓점 $A$에서 직선 $BC$에 내린 수선의 발을 $H$, 높이를 $h = AH$라 합니다. 넓이는 $S = \dfrac{1}{2}ah$이므로 $h$를 $b$와 $C$로 나타내면 됩니다.

**1단계. $C$가 예각일 때.** $H$는 꼭짓점 $C$ 쪽에 있고, 직각삼각형 $AHC$에서 $\angle ACH = C$이므로

$$
h = b\sin C
$$

**2단계. $C$가 직각일 때.** $H = C$이고 $h = b$입니다. $\sin 90^\circ = 1$이므로 이때도 $h = b\sin C$입니다.

**3단계. $C$가 둔각일 때.** $H$는 변 $BC$를 $C$ 쪽으로 늘인 직선 위, 삼각형의 바깥에 있습니다. 직각삼각형 $AHC$에서 $\angle ACH = 180^\circ - C$이므로

$$
h = b\sin(180^\circ - C) = b\sin C
$$

마지막 등호는 $\sin(180^\circ - \theta) = \sin\theta$(단위원에서 두 동경이 $y$축에 대칭이라 $y$좌표가 같음)를 쓴 것입니다.

**4단계. 정리.** 세 경우 모두 $h = b\sin C$이므로

$$
S = \frac{1}{2}ah = \frac{1}{2}ab\sin C
$$

중학교에서는 둔각일 때 $\sin(180^\circ - C)$를 따로 써야 했던 공식이, 삼각함수를 쓰면 모든 경우에 한 식으로 정리됩니다.

## 다양한 방법으로 넓이 구하기

**외접원의 반지름을 알 때.** 사인법칙에서 $\sin C = \dfrac{c}{2R}$이므로

$$
S = \frac{1}{2}ab \times \frac{c}{2R} = \frac{abc}{4R}
$$

**세 변을 알 때.** 코사인법칙으로 $\cos C$를 구하고, $\sin C = \sqrt{1 - \cos^2 C}$로 $\sin C$를 구한 뒤 공식에 넣습니다. ($0^\circ < C < 180^\circ$이면 $\sin C > 0$입니다.)

**평행사변형.** 이웃한 두 변의 길이가 $a,\ b$이고 끼인각이 $\theta$이면 대각선으로 나눈 두 삼각형의 넓이가 같으므로 넓이는 $ab\sin\theta$입니다.

> 참고: 세 변의 길이만으로 넓이를 구하는 헤론의 공식 $S = \sqrt{s(s-a)(s-b)(s-c)}$ ($s = \frac{a+b+c}{2}$)도 있습니다.

## 예시

**예 1.** $a = 4,\ b = 6,\ C = 150^\circ$일 때

$$
S = \frac{1}{2} \times 4 \times 6 \times \sin 150^\circ = 12 \times \frac{1}{2} = 6
$$

**예 2. 세 변이 $5,\ 7,\ 8$인 삼각형.** 길이 $7$인 변의 맞은편 각을 $\theta$라 하면

$$
\cos\theta = \frac{5^2 + 8^2 - 7^2}{2 \times 5 \times 8} = \frac{40}{80} = \frac{1}{2}
$$

이므로 $\theta = 60^\circ$이고

$$
S = \frac{1}{2} \times 5 \times 8 \times \frac{\sqrt{3}}{2} = 10\sqrt{3}
$$

(헤론의 공식으로도 $s = 10$, $\sqrt{10 \times 5 \times 3 \times 2} = \sqrt{300} = 10\sqrt{3}$으로 같습니다.)

## 자주 하는 실수

- 공식에 넣는 각은 두 변의 **끼인각**이어야 합니다.
- $\sin 150^\circ$를 음수로 착각하기 쉽습니다. $0^\circ < \theta < 180^\circ$에서 사인 값은 항상 양수입니다.
