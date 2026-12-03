---
title: lim sin x / x = 1
level: high
grade: 미적분Ⅱ
category: 미분법
summary: 각의 크기를 라디안으로 잴 때 x가 0에 가까워지면 sin x / x는 1에 가까워집니다. 단위원 위의 삼각형과 부채꼴의 넓이를 비교해서 증명합니다.
formula: '\begin{aligned}&\lim_{x\to0}\frac{\sin x}{x} = 1 \\ &\lim_{x\to0}\frac{\tan x}{x} = 1 \\ &\lim_{x\to0}\frac{1-\cos x}{x} = 0\end{aligned}'
formulas:
  - name: 사인함수의 극한
    tex: '\lim_{x\to0}\frac{\sin x}{x} = 1'
  - name: 탄젠트함수의 극한
    tex: '\lim_{x\to0}\frac{\tan x}{x} = 1'
  - name: 코사인함수의 극한
    tex: '\lim_{x\to0}\frac{1-\cos x}{x} = 0'
points:
  - '$x$의 단위는 **라디안**'
  - '증명: $\sin x < x < \tan x$ ($0 < x < \frac{\pi}{2}$)에서 $\cos x < \frac{\sin x}{x} < 1$'
order: 6012
prerequisites: [high/radian, high/function-limits]
---

## 공식

$x$의 단위가 라디안일 때

$$
\lim_{x\to0}\frac{\sin x}{x} = 1
$$

이 극한에서 다음 극한들도 얻어집니다.

$$
\lim_{x\to0}\frac{\tan x}{x} = 1,
\qquad
\lim_{x\to0}\frac{1-\cos x}{x} = 0
$$

## 유도 과정

**1단계. 그림을 그립니다.** $0 < x < \dfrac{\pi}{2}$라 합니다. 원점 $O$를 중심으로 하는 단위원 위에 점 $A(1,\ 0)$과 점 $P(\cos x,\ \sin x)$를 잡으면 $\angle AOP = x$입니다. 점 $A$에서 원에 그은 접선(직선 $x = 1$)과 반직선 $OP$의 연장선이 만나는 점을 $T$라 하면, $\overline{AT} = \tan x$이므로 $T(1,\ \tan x)$입니다.

**2단계. 세 도형을 비교합니다.** 그림에서 삼각형 $OAP$는 부채꼴 $OAP$ 안에 들어가고, 부채꼴 $OAP$는 삼각형 $OAT$ 안에 들어갑니다. 따라서 넓이 사이에

$$
\triangle OAP < \text{부채꼴 } OAP < \triangle OAT
$$

가 성립합니다.

**3단계. 각 넓이를 식으로 씁니다.**
- 삼각형 $OAP$: 밑변 $\overline{OA} = 1$, 높이는 $P$의 $y$좌표 $\sin x$이므로 $\dfrac12\sin x$
- 부채꼴 $OAP$: 반지름 1, 중심각 $x$(라디안)이므로 $\dfrac12\cdot1^2\cdot x = \dfrac12 x$
- 삼각형 $OAT$: 밑변 1, 높이 $\tan x$이므로 $\dfrac12\tan x$

양변에 2를 곱하면

$$
\sin x < x < \tan x
$$

**4단계. $\sin x$로 나눕니다.** $0 < x < \dfrac\pi2$에서 $\sin x > 0$이므로 부등호 방향은 그대로입니다.

$$
1 < \frac{x}{\sin x} < \frac{1}{\cos x}
$$

각 변의 역수를 취하면 (모두 양수이므로 부등호 방향이 바뀝니다)

$$
\cos x < \frac{\sin x}{x} < 1
$$

**5단계. 우극한.** $x \to 0+$일 때 $\cos x \to 1$이므로, 양쪽에서 1로 조여지는 $\dfrac{\sin x}{x}$도 1로 수렴합니다.

**6단계. 좌극한.** $x < 0$이면 $-x > 0$이고

$$
\frac{\sin x}{x} = \frac{-\sin x}{-x} = \frac{\sin(-x)}{-x}
$$

이므로 $x \to 0-$일 때의 값은 5단계와 같이 1입니다. 좌극한과 우극한이 같으므로 극한값은 1입니다.

**7단계. 다른 두 극한.** 탄젠트는

$$
\frac{\tan x}{x} = \frac{\sin x}{x}\cdot\frac{1}{\cos x} \to 1\cdot1 = 1
$$

코사인은 분자, 분모에 $1+\cos x$를 곱해 $1-\cos^2 x = \sin^2 x$를 만듭니다.

$$
\begin{aligned}
\frac{1-\cos x}{x}
&= \frac{\sin^2 x}{x(1+\cos x)} \\
&= \frac{\sin x}{x}\cdot\frac{\sin x}{1+\cos x} \\
&\to 1\cdot\frac{0}{2} = 0
\end{aligned}
$$

## 예시

**예 1.** $\displaystyle\lim_{x\to0}\frac{\sin 3x}{x}$

$$
\lim_{x\to0}\frac{\sin 3x}{3x}\cdot 3 = 1\cdot3 = 3
$$

$3x = t$로 놓으면 $x \to 0$일 때 $t \to 0$이므로 $\dfrac{\sin 3x}{3x} \to 1$입니다.

**예 2.** $\displaystyle\lim_{x\to0}\frac{\sin 2x}{\sin 5x}$

분자, 분모를 각각 $\dfrac{\sin\square}{\square}$ 꼴로 맞춥니다.

$$
\lim_{x\to0}\frac{\frac{\sin 2x}{2x}\cdot 2x}{\frac{\sin 5x}{5x}\cdot 5x}
= \frac{1\cdot 2}{1\cdot 5} = \frac25
$$

## 자주 하는 실수

- 각을 도($^\circ$)로 재면서 이 공식을 쓰는 실수. 부채꼴의 넓이가 $\dfrac12 r^2 x$인 것은 $x$가 라디안일 때뿐입니다. 도 단위라면 $\displaystyle\lim_{x\to0}\frac{\sin x^\circ}{x} = \frac{\pi}{180}$이 됩니다.
- $\displaystyle\lim_{x\to0}\frac{\sin 3x}{x}$를 1로 쓰는 실수. 사인 안의 식과 분모가 같아야 1입니다.
- $\displaystyle\lim_{x\to\infty}\frac{\sin x}{x}$도 1이라고 생각하는 실수. $x \to \infty$이면 $|\sin x| \le 1$이므로 이 극한은 0입니다.
