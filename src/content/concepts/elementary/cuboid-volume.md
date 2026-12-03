---
title: 직육면체의 부피와 겉넓이
level: elementary
grade: 초6
category: 직육면체의 겉넓이와 부피
summary: 직육면체의 부피는 가로 × 세로 × 높이이고, 겉넓이는 여섯 면의 넓이를 모두 더한 값입니다. 쌓기나무와 전개도로 그 이유를 알 수 있습니다.
formula: '\begin{aligned}&\text{(직육면체의 부피)} \\ &= \text{(가로)} \times \text{(세로)} \times \text{(높이)} \\ &\text{(정육면체의 부피)} \\ &= \text{(한 모서리)} \times \text{(한 모서리)} \\ &\quad \times \text{(한 모서리)} \\ &\text{(직육면체의 겉넓이)} \\ &= \{\text{(가로)} \times \text{(세로)} + \text{(세로)} \times \text{(높이)} \\ &\quad + \text{(가로)} \times \text{(높이)}\} \times 2\end{aligned}'
formulas:
  - name: 직육면체의 부피
    tex: '\begin{aligned}&\text{(직육면체의 부피)} \\ &= \text{(가로)} \times \text{(세로)} \times \text{(높이)}\end{aligned}'
  - name: 밑면을 이용한 직육면체의 부피
    tex: '\begin{aligned}&\text{(직육면체의 부피)} \\ &= \text{(밑면의 넓이)} \times \text{(높이)}\end{aligned}'
  - name: 정육면체의 부피
    tex: '\begin{aligned}&\text{(정육면체의 부피)} \\ &= \text{(한 모서리)} \times \text{(한 모서리)} \\ &\quad \times \text{(한 모서리)}\end{aligned}'
  - name: 직육면체의 겉넓이
    tex: '\begin{aligned}&\text{(직육면체의 겉넓이)} \\ &= \{\text{(가로)} \times \text{(세로)} + \text{(세로)} \times \text{(높이)} \\ &\quad + \text{(가로)} \times \text{(높이)}\} \times 2\end{aligned}'
  - name: 정육면체의 겉넓이
    tex: '\begin{aligned}&\text{(정육면체의 겉넓이)} \\ &= \text{(한 면의 넓이)} \times 6\end{aligned}'
points:
  - '**부피**: 입체도형이 공간에서 차지하는 크기 (단위: 1 cm³)'
  - '**겉넓이**: 입체도형의 겉면 전체의 넓이'
order: 640
term: 1
prerequisites: [elementary/cuboid, elementary/area-volume-units]
---

## 개념

### 부피

입체도형이 공간에서 차지하는 크기를 **부피**라고 합니다. 부피는 한 모서리가 1 cm인 정육면체(1 cm³)가 몇 개 들어가는지로 잽니다.

$$
\begin{aligned}
&\text{(직육면체의 부피)} \\
&= \text{(가로)} \times \text{(세로)} \times \text{(높이)} \\
&= \text{(밑면의 넓이)} \times \text{(높이)}
\end{aligned}
$$

$$
\begin{aligned}
&\text{(정육면체의 부피)} \\
&= \text{(한 모서리)} \times \text{(한 모서리)} \\
&\quad \times \text{(한 모서리)}
\end{aligned}
$$

### 겉넓이

입체도형의 겉면 전체의 넓이를 **겉넓이**라고 합니다. 직육면체는 모양과 크기가 같은 면이 2개씩 3쌍이므로

$$
\begin{aligned}
&\text{(직육면체의 겉넓이)} \\
&= \{\text{(가로)} \times \text{(세로)} \\
&\quad + \text{(세로)} \times \text{(높이)} \\
&\quad + \text{(가로)} \times \text{(높이)}\} \times 2
\end{aligned}
$$

정육면체는 똑같은 정사각형 6개이므로 (한 면의 넓이) × 6입니다.

## 왜 그럴까?

### 부피: 쌓기나무로 채우기

**1단계.** 가로 4 cm, 세로 3 cm, 높이 2 cm인 상자를 1 cm³짜리 쌓기나무로 채웁니다.

**2단계.** 바닥 한 층에는 가로로 4개씩 3줄, 즉 $4 \times 3 = 12$개가 놓입니다. 이 수는 **밑면의 넓이 12 cm²**와 같습니다.

**3단계.** 높이가 2 cm이므로 이런 층이 2층 쌓입니다. 쌓기나무는 모두 $12 \times 2 = 24$개입니다.

**4단계.** 따라서 부피는 $4 \times 3 \times 2 = 24\,(\text{cm}^3)$입니다. (가로 × 세로)가 한 층의 개수, (높이)가 층의 수입니다.

### 겉넓이: 전개도로 펼치기

**1단계.** 직육면체를 펼쳐 전개도를 만들면 직사각형 6개가 나옵니다. 마주 보는 면끼리 모양과 크기가 같으므로 (가로 × 세로), (세로 × 높이), (가로 × 높이)인 면이 각각 2개씩 있습니다.

**2단계.** 세 종류의 면 넓이를 더한 뒤 2를 곱하면 겉넓이입니다.

**3단계.** 다른 방법도 있습니다. 전개도에서 옆면 4개는 이어져서 하나의 큰 직사각형이 됩니다. 이 직사각형의 가로는 **밑면의 둘레**, 세로는 **높이**입니다. 그래서

$$
\begin{aligned}
&\text{(겉넓이)} \\
&= \text{(밑면의 넓이)} \times 2 \\
&\quad + \text{(밑면의 둘레)} \times \text{(높이)}
\end{aligned}
$$

## 예시

**예 1.** 가로 5 cm, 세로 3 cm, 높이 4 cm인 직육면체

- 부피: $5 \times 3 \times 4 = 60\,(\text{cm}^3)$
- 겉넓이: $(15 + 12 + 20) \times 2 = 94\,(\text{cm}^2)$
- 옆면으로 확인: $15 \times 2 + 16 \times 4 = 30 + 64 = 94\,(\text{cm}^2)$ (밑면의 둘레는 $5 + 3 + 5 + 3 = 16$ cm)

**예 2.** 한 모서리가 3 cm인 정육면체

- 부피: $3 \times 3 \times 3 = 27\,(\text{cm}^3)$
- 겉넓이: $3 \times 3 \times 6 = 54\,(\text{cm}^2)$

**예 3.** 가로 4 m, 세로 3 m, 높이 2.5 m인 방의 부피는 $4 \times 3 \times 2.5 = 30\,(\text{m}^3)$입니다.

## 자주 하는 실수

- 부피의 단위는 cm³, 겉넓이의 단위는 cm²입니다. 섞어 쓰지 않습니다.
- 겉넓이를 구할 때 세 면만 더하고 2를 곱하는 것을 잊으면 절반만 구한 것입니다.
- 가로, 세로, 높이의 단위가 다르면 먼저 같은 단위로 바꾼 뒤 계산합니다.
