---
title: 원의 넓이
level: elementary
grade: 초6
category: 원의 넓이
summary: 원의 넓이는 반지름 × 반지름 × 원주율입니다. 원을 잘게 잘라 다시 붙이면 직사각형에 가까워지기 때문입니다.
formula: '\begin{aligned} &\text{(원의 넓이)} \\ &= \text{(반지름)} \times \text{(반지름)} \times \text{(원주율)} \end{aligned}'
formulas:
  - name: 원의 넓이
    tex: '\begin{aligned} &\text{(원의 넓이)} \\ &= \text{(반지름)} \times \text{(반지름)} \times \text{(원주율)} \end{aligned}'
points:
  - '**원주율**: (원주) ÷ (지름). 원의 크기와 상관없이 같고, 보통 3.14를 씀'
  - '원을 잘게 잘라 붙이면 가로 = (원주) ÷ 2, 세로 = (반지름)인 직사각형이 됨'
order: 683
term: 2
prerequisites: [elementary/circumference, elementary/rectangle-area, elementary/parallelogram-area]
---

## 먼저 알아 둘 것: 원주율

원의 둘레(원주)를 지름으로 나눈 값은 원의 크기와 상관없이 항상 같습니다. 이 값을 **원주율**이라 하고, 초등학교에서는 보통 3.14를 씁니다.

$$
\text{(원주)} = \text{(지름)} \times \text{(원주율)}
$$

## 유도 과정

**1단계.** 원을 피자처럼 중심에서 똑같은 크기의 조각 여러 개로 자릅니다.

**2단계.** 조각들을 위아래로 번갈아 뒤집어 가며 옆으로 나란히 붙입니다. 그러면 위쪽과 아래쪽이 울퉁불퉁한 평행사변형 비슷한 모양이 됩니다.

**3단계.** 조각을 더 잘게 자를수록 울퉁불퉁한 부분이 펴져서 모양이 **직사각형**에 점점 가까워집니다.

**4단계.** 이 직사각형의 가로와 세로를 구합니다.

- 가로: 원의 둘레 중 절반이 위쪽에, 절반이 아래쪽에 놓이므로 가로는 원주의 절반입니다.

$$
\begin{aligned}
\text{(가로)} &= \text{(원주)} \div 2 \\
&= \text{(지름)} \times \text{(원주율)} \div 2 \\
&= \text{(반지름)} \times \text{(원주율)}
\end{aligned}
$$

- 세로: 각 조각의 길이, 즉 원의 **반지름**입니다.

**5단계.** 직사각형의 넓이 = (가로) × (세로)이므로

$$
\begin{aligned}
&\text{(원의 넓이)} \\
&= \text{(반지름)} \times \text{(원주율)} \times \text{(반지름)}
\end{aligned}
$$

## 예시

반지름이 5 cm인 원의 넓이는 $5 \times 5 \times 3.14 = 78.5\,(\text{cm}^2)$입니다.

> 참고: 중학교에서는 원주율을 $\pi$(파이)로 나타내어, 원의 넓이를 $\pi r^2$이라고 씁니다.
