---
title: 삼각함수의 덧셈정리
level: high
grade: 미적분Ⅱ
category: 미분법
summary: 두 각의 합과 차에 대한 삼각함수 값을 각각의 사인, 코사인으로 나타내는 공식입니다. 단위원 위 두 점 사이의 거리를 두 가지로 계산해서 얻습니다.
formula: '\begin{aligned}&\sin(\alpha\pm\beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta \\ &\cos(\alpha\pm\beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta \\ &\tan(\alpha\pm\beta) = \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}\end{aligned}'
formulas:
  - name: 사인함수의 덧셈정리
    tex: '\sin(\alpha\pm\beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta'
  - name: 코사인함수의 덧셈정리
    tex: '\cos(\alpha\pm\beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta'
  - name: 탄젠트함수의 덧셈정리
    tex: '\tan(\alpha\pm\beta) = \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}'
points:
  - '복부호는 같은 순서(위는 위끼리, 아래는 아래끼리)'
  - '탄젠트 공식은 분모가 0이 아니고 각 탄젠트 값이 정의될 때 성립'
order: 6010
prerequisites: [high/trig-functions, high/distance-formula]
---

## 공식

$$
\begin{aligned}
\sin(\alpha+\beta) &= \sin\alpha\cos\beta + \cos\alpha\sin\beta \\
\sin(\alpha-\beta) &= \sin\alpha\cos\beta - \cos\alpha\sin\beta \\
\cos(\alpha+\beta) &= \cos\alpha\cos\beta - \sin\alpha\sin\beta \\
\cos(\alpha-\beta) &= \cos\alpha\cos\beta + \sin\alpha\sin\beta
\end{aligned}
$$

$$
\tan(\alpha\pm\beta) = \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}
$$

탄젠트 공식은 분모가 0이 아니고 각 탄젠트 값이 정의될 때 성립합니다. 복부호는 같은 순서(위는 위끼리, 아래는 아래끼리)입니다.

## 유도 과정

가장 먼저 $\cos(\alpha-\beta)$를 구하고, 나머지는 이것에서 끌어냅니다.

**1단계. 단위원 위에 두 점을 잡습니다.** 원점 $O$가 중심이고 반지름이 1인 원 위에, 동경이 $x$축의 양의 방향과 이루는 각이 각각 $\alpha, \beta$인 점

$$
P(\cos\alpha,\ \sin\alpha), \quad Q(\cos\beta,\ \sin\beta)
$$

를 잡습니다. 두 동경 $OQ$에서 $OP$까지 돌아간 각은 $\alpha - \beta$입니다.

**2단계. 두 점 사이의 거리 공식으로 $\overline{PQ}^2$을 구합니다.**

$$
\begin{aligned}
\overline{PQ}^2
&= (\cos\alpha-\cos\beta)^2 + (\sin\alpha-\sin\beta)^2 \\
&= (\cos^2\alpha+\sin^2\alpha) + (\cos^2\beta+\sin^2\beta) \\
&\quad - 2(\cos\alpha\cos\beta+\sin\alpha\sin\beta) \\
&= 2 - 2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)
\end{aligned}
$$

$\sin^2\theta + \cos^2\theta = 1$을 두 번 썼습니다.

**3단계. 그림 전체를 회전시킵니다.** 원점을 중심으로 두 점을 함께 $-\beta$만큼 회전하면 $Q$는 $Q'(1,\ 0)$으로, $P$는 동경의 각이 $\alpha-\beta$인 점 $P'$으로 옮겨집니다.

$$
P'(\cos(\alpha-\beta),\ \sin(\alpha-\beta)), \quad Q'(1,\ 0)
$$

회전해도 두 점 사이의 거리는 변하지 않으므로 $\overline{P'Q'} = \overline{PQ}$입니다.

**4단계. 회전한 뒤의 거리를 다시 계산합니다.** $\theta = \alpha-\beta$라 하면

$$
\begin{aligned}
\overline{P'Q'}^2
&= (\cos\theta-1)^2 + \sin^2\theta \\
&= \cos^2\theta + \sin^2\theta - 2\cos\theta + 1 \\
&= 2 - 2\cos(\alpha-\beta)
\end{aligned}
$$

**5단계. 비교합니다.** 2단계와 4단계의 값이 같으므로

$$
\cos(\alpha-\beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta
$$

**6단계. $\cos(\alpha+\beta)$.** 5단계의 $\beta$ 자리에 $-\beta$를 넣습니다. $\cos(-\beta) = \cos\beta$, $\sin(-\beta) = -\sin\beta$이므로

$$
\cos(\alpha+\beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta
$$

**7단계. $\sin(\alpha+\beta)$.** $\sin\theta = \cos\left(\dfrac{\pi}{2}-\theta\right)$를 이용해 코사인 공식으로 바꿉니다.

$$
\begin{aligned}
\sin(\alpha+\beta)
&= \cos\left\{\left(\tfrac{\pi}{2}-\alpha\right)-\beta\right\} \\
&= \cos\left(\tfrac{\pi}{2}-\alpha\right)\cos\beta \\
&\quad + \sin\left(\tfrac{\pi}{2}-\alpha\right)\sin\beta \\
&= \sin\alpha\cos\beta + \cos\alpha\sin\beta
\end{aligned}
$$

여기에 $\beta$ 대신 $-\beta$를 넣으면 $\sin(\alpha-\beta)$ 공식이 나옵니다.

**8단계. 탄젠트.** $\tan(\alpha+\beta) = \dfrac{\sin(\alpha+\beta)}{\cos(\alpha+\beta)}$의 분자, 분모를 $\cos\alpha\cos\beta$로 나누면

$$
\tan(\alpha+\beta) = \frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}
$$

$\beta$ 대신 $-\beta$를 넣으면 $\tan(-\beta) = -\tan\beta$이므로 차의 공식이 나옵니다.

> 참고: 덧셈정리에서 $\beta = \alpha$로 놓으면 $\sin 2\alpha = 2\sin\alpha\cos\alpha$, $\cos 2\alpha = \cos^2\alpha - \sin^2\alpha$를 얻습니다.

## 예시

**예 1.** $\cos 15^\circ$의 값

$$
\begin{aligned}
\cos(45^\circ-30^\circ)
&= \frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12 \\
&= \frac{\sqrt6+\sqrt2}{4}
\end{aligned}
$$

**예 2.** $\tan 15^\circ$의 값

$$
\begin{aligned}
\tan(45^\circ-30^\circ)
&= \frac{1-\frac{1}{\sqrt3}}{1+\frac{1}{\sqrt3}}
= \frac{\sqrt3-1}{\sqrt3+1} \\
&= \frac{(\sqrt3-1)^2}{2} = 2-\sqrt3
\end{aligned}
$$

**예 3.** 두 직선이 이루는 각

직선 $y = 3x$와 $y = \dfrac12 x$가 $x$축의 양의 방향과 이루는 각을 각각 $\alpha, \beta$라 하면 $\tan\alpha = 3$, $\tan\beta = \dfrac12$입니다. 두 직선이 이루는 예각 $\theta = \alpha - \beta$에 대해

$$
\tan\theta = \frac{3-\frac12}{1+3\cdot\frac12}
= \frac{\frac52}{\frac52} = 1
$$

이므로 $\theta = \dfrac{\pi}{4}$입니다.

## 자주 하는 실수

- $\sin(\alpha+\beta) = \sin\alpha + \sin\beta$로 쓰는 실수. 예를 들어 $\sin 90^\circ = 1$이지만 $\sin 45^\circ + \sin 45^\circ = \sqrt2$입니다.
- 코사인 공식의 부호를 바꾸어 쓰는 실수. 코사인은 **합일 때 빼기, 차일 때 더하기**로 부호가 반대입니다.
