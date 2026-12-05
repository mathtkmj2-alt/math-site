---
title: 미분가능성과 연속성
level: high
grade: 미적분Ⅰ
category: 미분
summary: 미분가능한 함수는 반드시 연속입니다. 하지만 연속이라고 해서 미분가능한 것은 아니며, y=|x|가 대표적인 예입니다.
formula: '\begin{aligned}&\text{미분가능} \Rightarrow \text{연속} \\ &\text{연속} \nRightarrow \text{미분가능}\end{aligned}'
formulas:
  - name: 미분가능성과 연속성
    tex: '\text{미분가능} \Rightarrow \text{연속}'
  - name: 역은 성립하지 않음
    tex: '\text{연속} \nRightarrow \text{미분가능}'
points:
  - '$x = a$에서 **미분가능**: $f''(a) = \lim_{h \to 0} \frac{f(a+h) - f(a)}{h}$가 존재'
  - '미분가능하려면 $h \to 0-$, $h \to 0+$일 때의 극한이 같아야 함'
  - '그래프로는 끊어지지 않고 뾰족하지 않게 이어짐. 다항함수는 모든 실수에서 미분가능'
  - '반례: $y = |x|$는 $x = 0$에서 연속이지만 미분가능하지 않음'
order: 4008
prerequisites: [high/derivative-definition, high/continuity]
---

## 개념

함수 $f(x)$가 $x = a$에서 미분가능하다는 것은 극한값

$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

가 존재한다는 뜻입니다. 극한값이 존재하려면 좌극한과 우극한이 같아야 하므로, 미분가능하려면

$$
\begin{aligned}
&\lim_{h \to 0-} \frac{f(a + h) - f(a)}{h} \\
&= \lim_{h \to 0+} \frac{f(a + h) - f(a)}{h}
\end{aligned}
$$

이어야 합니다. 그래프로는 점 $(a, f(a))$에서 **끊어지지 않고 뾰족하지 않게** 매끄럽게 이어진다는 뜻입니다.

어떤 구간의 모든 점에서 미분가능하면 그 구간에서 미분가능하다고 합니다. 다항함수는 모든 실수에서 미분가능합니다.

### 핵심 관계

- $f(x)$가 $x = a$에서 미분가능하면 $x = a$에서 연속입니다.
- 그 역은 성립하지 않습니다. 연속이지만 미분가능하지 않은 함수가 있습니다.

## 증명 (미분가능하면 연속)

**1단계.** 목표는 $\displaystyle\lim_{x \to a} f(x) = f(a)$, 즉 $\displaystyle\lim_{x \to a} \{f(x) - f(a)\} = 0$을 보이는 것입니다.

**2단계.** $x \neq a$일 때 $f(x) - f(a)$를 미분계수가 나오는 꼴로 바꿉니다. $x - a$로 나누었다가 다시 곱하면 됩니다.

$$
f(x) - f(a) = \frac{f(x) - f(a)}{x - a} \times (x - a)
$$

**3단계.** 미분가능하다는 가정에서 앞의 분수는 $f'(a)$라는 실수로 수렴하고, 뒤의 $x - a$는 $0$으로 수렴합니다. 두 극한값이 모두 실수이므로 곱의 극한 성질을 쓸 수 있습니다.

$$
\lim_{x \to a} \{f(x) - f(a)\} = f'(a) \times 0 = 0
$$

**4단계.** 따라서 $\displaystyle\lim_{x \to a} f(x) = f(a)$이고, $f(x)$는 $x = a$에서 연속입니다.

## 반례: $y = |x|$ (연속이지만 미분가능하지 않음)

**1단계. 연속인지 확인.** $f(x) = |x|$에서 $\displaystyle\lim_{x \to 0+} |x| = 0$, $\displaystyle\lim_{x \to 0-} |x| = 0$, $f(0) = 0$이므로 $x = 0$에서 연속입니다.

**2단계. 우극한.** $h > 0$이면 $|h| = h$이므로

$$
\lim_{h \to 0+} \frac{|0 + h| - |0|}{h} = \lim_{h \to 0+} \frac{h}{h} = 1
$$

**3단계. 좌극한.** $h < 0$이면 $|h| = -h$이므로

$$
\lim_{h \to 0-} \frac{|0 + h| - |0|}{h} = \lim_{h \to 0-} \frac{-h}{h} = -1
$$

**4단계.** 좌극한과 우극한이 다르므로 $f'(0)$은 존재하지 않습니다. 그래프로 보면 원점에서 왼쪽은 기울기 $-1$, 오른쪽은 기울기 $1$인 두 직선이 만나 **뾰족한 점**이 생겨, 하나의 접선을 정할 수 없습니다.
