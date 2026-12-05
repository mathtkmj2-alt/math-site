---
title: 미분계수와 접선의 기울기
level: high
grade: 미적분Ⅰ
category: 미분
summary: 평균변화율에서 구간의 길이를 0으로 보낸 극한이 미분계수입니다. 미분계수는 그 점에서 그은 접선의 기울기와 같습니다.
formula: '\begin{aligned}&\frac{\Delta y}{\Delta x} = \frac{f(b) - f(a)}{b - a} \\ &f''(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h} \\ &f''(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}\end{aligned}'
formulas:
  - name: 평균변화율
    tex: '\frac{\Delta y}{\Delta x} = \frac{f(b) - f(a)}{b - a}'
  - name: 미분계수
    tex: 'f''(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}'
  - name: 미분계수 (다른 꼴)
    tex: 'f''(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}'
points:
  - '**평균변화율**: $x$가 $a$에서 $b$까지 변할 때 $\frac{\Delta y}{\Delta x}$'
  - '**미분계수**(순간변화율) $f''(a)$: 평균변화율에서 $\Delta x \to 0$일 때의 극한값'
  - '이 극한값이 존재하면 $x = a$에서 **미분가능**'
  - '$f''(a)$는 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 **접선의 기울기**'
order: 4006
prerequisites: [high/function-limits, middle/linear-function]
---

## 개념

### 증분과 평균변화율

함수 $y = f(x)$에서 $x$의 값이 $a$에서 $b$까지 변할 때, $x$의 변화량 $\Delta x = b - a$와 $y$의 변화량 $\Delta y = f(b) - f(a)$를 각각 $x$와 $y$의 **증분**이라고 합니다. 이때

$$
\frac{\Delta y}{\Delta x} = \frac{f(b) - f(a)}{b - a} = \frac{f(a + \Delta x) - f(a)}{\Delta x}
$$

를 $x$가 $a$에서 $b$까지 변할 때의 **평균변화율**이라고 합니다.

### 미분계수(순간변화율)

평균변화율에서 $\Delta x \to 0$일 때의 극한값이 존재하면, 이 값을 $x = a$에서의 **순간변화율** 또는 **미분계수**라 하고 $f'(a)$로 나타냅니다. $\Delta x$를 $h$로 쓰면

$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

$x = a + h$로 놓으면 $h \to 0$은 $x \to a$와 같으므로 다음과 같이 써도 됩니다.

$$
f'(a) = \lim_{x \to a} \frac{f(x) - f(a)}{x - a}
$$

이 극한값이 존재할 때 $f(x)$는 $x = a$에서 **미분가능**하다고 합니다.

### 기하적 의미

**미분계수 $f'(a)$는 곡선 $y = f(x)$ 위의 점 $(a, f(a))$에서의 접선의 기울기**입니다.

## 왜 그럴까? (할선에서 접선으로)

**1단계.** 곡선 $y = f(x)$ 위에 두 점 $\mathrm{P}(a, f(a))$, $\mathrm{Q}(a + h, f(a + h))$를 잡습니다. 두 점을 지나는 직선 PQ(할선)의 기울기는

$$
\frac{f(a + h) - f(a)}{(a + h) - a} = \frac{f(a + h) - f(a)}{h}
$$

로, 평균변화율과 같습니다.

**2단계.** 이제 점 P는 고정하고 점 Q를 곡선을 따라 P 쪽으로 움직입니다. 이것은 $h \to 0$으로 보내는 것과 같습니다.

**3단계.** Q가 P에 한없이 가까워지면 직선 PQ는 점 P에서 곡선에 닿는 한 직선에 한없이 가까워집니다. 이 직선을 점 P에서의 **접선**이라고 합니다.

**4단계.** 직선 PQ의 기울기가 접선의 기울기에 가까워지므로, 2단계의 극한값인 $f'(a)$가 바로 접선의 기울기입니다.

> 평균변화율은 "구간 전체에서 평균적으로 얼마나 빨리 변했는가", 미분계수는 "바로 그 순간에 얼마나 빨리 변하는가"를 나타냅니다.
