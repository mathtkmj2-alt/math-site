---
title: 부채꼴의 호의 길이와 넓이
level: middle
grade: 중1
category: 평면도형의 성질
summary: 한 원에서 부채꼴의 호의 길이와 넓이는 중심각의 크기에 정비례합니다. 그래서 원 전체의 둘레와 넓이에 (중심각)/360을 곱하면 됩니다.
formula: '\begin{aligned}&l = 2\pi r \times \dfrac{x}{360},\quad S = \pi r^2 \times \dfrac{x}{360} \\ &S = \dfrac{1}{2}rl\end{aligned}'
formulas:
  - name: 부채꼴의 호의 길이
    tex: 'l = 2\pi r \times \dfrac{x}{360}'
  - name: 부채꼴의 넓이
    tex: 'S = \pi r^2 \times \dfrac{x}{360}'
  - name: 호의 길이로 구하는 부채꼴의 넓이
    tex: 'S = \dfrac{1}{2}rl'
  - name: 원의 둘레
    tex: '2\pi r'
  - name: 원의 넓이
    tex: '\pi r^2'
points:
  - '반지름 $r$, 중심각 $x^\circ$인 부채꼴의 호의 길이 $l$, 넓이 $S$'
  - '**호** $\overset{\frown}{AB}$: 원 위의 두 점 사이의 원의 일부분'
  - '**현**: 두 점을 이은 선분 (지름이 가장 긴 현)'
  - '**부채꼴**: 두 반지름과 호로 이루어진 도형'
  - '**중심각**: 두 반지름이 이루는 각'
  - '**활꼴**: 현과 호로 이루어진 도형'
  - '**원주율** $\pi = 3.14159\cdots$: 원의 지름에 대한 둘레의 비'
order: 136
prerequisites: [elementary/circumference, elementary/circle-area, middle/direct-inverse-proportion]
---

## 용어

원 O 위의 두 점 A, B에 대하여

- **호 AB**: 원 위의 두 점 A, B 사이에 있는 원의 일부분. 기호로 $\overset{\frown}{AB}$
- **현 AB**: 두 점 A, B를 이은 선분. 지름은 가장 긴 현입니다.
- **부채꼴 AOB**: 두 반지름 OA, OB와 호 AB로 이루어진 도형
- **중심각**: 부채꼴에서 두 반지름이 이루는 각 $\angle AOB$
- **활꼴**: 현 AB와 호 AB로 이루어진 도형

## 원주율 $\pi$

원의 지름에 대한 둘레의 비는 원의 크기와 상관없이 일정하며, 이 값을 **원주율**이라 하고 $\pi$(파이)로 나타냅니다. $\pi = 3.14159\cdots$로 끝없이 이어지는 수이므로 중학교부터는 3.14 대신 기호 $\pi$를 그대로 씁니다. 반지름이 $r$인 원에서

$$
(\text{둘레}) = 2\pi r, \qquad (\text{넓이}) = \pi r^2
$$

## 공식

반지름이 $r$, 중심각의 크기가 $x^\circ$인 부채꼴의 호의 길이를 $l$, 넓이를 $S$라고 하면

$$
l = 2\pi r \times \frac{x}{360}, \qquad S = \pi r^2 \times \frac{x}{360}
$$

또 호의 길이를 알 때는

$$
S = \frac{1}{2} r l
$$

## 유도 과정

**1단계. 중심각이 같으면 호와 넓이도 같습니다.** 한 원에서 중심각의 크기가 같은 두 부채꼴은 원의 중심을 축으로 돌리면 완전히 포개어집니다. 따라서 호의 길이와 넓이가 각각 같습니다.

**2단계. 호의 길이와 넓이는 중심각에 정비례합니다.** 중심각이 $20^\circ$인 부채꼴 3개를 이어 붙이면 중심각이 $60^\circ$인 부채꼴이 됩니다. 1단계에 의해 세 조각의 호와 넓이가 같으므로, 중심각이 3배가 되면 호의 길이와 넓이도 3배가 됩니다. 다른 배수도 마찬가지이므로 호의 길이와 넓이는 중심각의 크기에 **정비례**합니다.

**3단계. 원 전체와 비교합니다.** 원 전체는 중심각이 $360^\circ$인 부채꼴로 볼 수 있습니다. 중심각이 $x^\circ$인 부채꼴은 원 전체의 $\dfrac{x}{360}$이므로

$$
l = 2\pi r \times \frac{x}{360}, \qquad S = \pi r^2 \times \frac{x}{360}
$$

**4단계. $S = \dfrac{1}{2}rl$을 이끌어 냅니다.** 넓이 공식의 $\pi r^2$을 $\dfrac{1}{2} r \times 2\pi r$로 나누어 씁니다.

$$
\begin{aligned}
S &= \pi r^2 \times \frac{x}{360} \\
&= \frac{1}{2} r \times \left(2\pi r \times \frac{x}{360}\right) \\
&= \frac{1}{2} r l
\end{aligned}
$$

**직관적으로 보기.** 부채꼴을 아주 가는 부채꼴 여러 개로 잘라 서로 엇갈리게 붙이면, 가로가 $\dfrac{1}{2}l$, 세로가 $r$에 가까운 직사각형 모양이 됩니다. 그래서 넓이가 $\dfrac{1}{2}rl$입니다. 밑변이 $l$, 높이가 $r$인 삼각형의 넓이와 같은 모양의 식입니다.

## 예시

**예 1.** 반지름이 6 cm, 중심각이 $120^\circ$인 부채꼴

$$
\begin{aligned}
l &= 2\pi \times 6 \times \frac{120}{360} = 4\pi\ (\text{cm}) \\
S &= \pi \times 6^2 \times \frac{120}{360} = 12\pi\ (\text{cm}^2)
\end{aligned}
$$

확인: $\dfrac{1}{2} \times 6 \times 4\pi = 12\pi$로 같습니다.

**예 2.** 반지름이 4 cm, 호의 길이가 $3\pi$ cm인 부채꼴의 넓이는 $\dfrac{1}{2} \times 4 \times 3\pi = 6\pi\ (\text{cm}^2)$입니다. 중심각을 $x^\circ$라 하면

$$
2\pi \times 4 \times \frac{x}{360} = 3\pi, \quad \frac{8x}{360} = 3, \quad x = 135
$$

## 자주 하는 실수

- **현의 길이는 중심각에 정비례하지 않습니다.** 중심각이 2배가 되어도 현의 길이는 2배보다 짧습니다. 중심각이 $60^\circ$인 현 두 개가 이루는 꺾인 선보다, 중심각이 $120^\circ$인 현 하나(곧은 선분)가 더 짧기 때문입니다. 다만 중심각의 크기가 같으면 현의 길이는 같습니다.
- 부채꼴의 둘레는 호의 길이만이 아니라 반지름 2개를 더한 $l + 2r$입니다.
- 답에 $\pi$를 3.14로 바꾸지 않고 그대로 둡니다(문제에서 따로 말하지 않으면).
