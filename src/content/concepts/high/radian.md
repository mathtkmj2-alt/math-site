---
title: 일반각과 호도법
level: high
grade: 대수
category: 삼각함수
summary: 동경이 돌아간 양으로 각을 나타내는 것이 일반각이고, 반지름과 호의 길이의 비로 각을 재는 방법이 호도법입니다. 180°는 π 라디안입니다.
formula: '\begin{aligned}&\pi\ \text{rad} = 180^\circ \\ &l = r\theta,\quad S = \tfrac{1}{2}r^2\theta \\ &360^\circ \times n + \alpha^\circ\end{aligned}'
formulas:
  - name: 호도법과 육십분법의 관계
    tex: '\pi\ \text{rad} = 180^\circ'
  - name: 부채꼴의 호의 길이
    tex: 'l = r\theta'
  - name: 부채꼴의 넓이
    tex: 'S = \tfrac{1}{2}r^2\theta'
  - name: 일반각
    tex: '360^\circ \times n + \alpha^\circ'
points:
  - '**호도법**: 반지름이 $r$인 원에서 길이가 $r$인 호에 대한 중심각이 **1라디안** ($\approx 57.3^\circ$)'
  - '부채꼴은 반지름 $r$, 중심각 $\theta$(라디안)'
  - '**일반각**: 동경 $OP$가 나타내는 각 전체 ($n$은 정수, 보통 $0^\circ \le \alpha < 360^\circ$)'
  - '동경이 시계 반대 방향으로 돌면 양의 각, 시계 방향이면 음의 각'
order: 3016
prerequisites: [middle/sector]
---

## 일반각

평면 위에 점 $O$와 반직선 $OX$를 고정하고, 반직선 $OP$를 점 $O$를 중심으로 회전시킨다고 합시다. 이때 $OX$를 **시초선**, $OP$를 **동경**이라고 합니다. 동경이 시계 반대 방향으로 돌면 양의 각, 시계 방향으로 돌면 음의 각으로 정합니다.

동경 $OP$가 나타내는 한 각의 크기를 $\alpha^\circ$라 하면, 동경이 한 바퀴($360^\circ$)씩 더 돌거나 덜 돌아도 같은 위치에 옵니다. 그래서 동경 $OP$가 나타내는 각 전체는

$$
360^\circ \times n + \alpha^\circ \quad (n\text{은 정수})
$$

로 쓸 수 있고, 이것을 동경 $OP$가 나타내는 **일반각**이라고 합니다. 보통 $\alpha$는 $0^\circ \le \alpha < 360^\circ$로 잡습니다.

예를 들어 $420^\circ = 360^\circ \times 1 + 60^\circ$, $-300^\circ = 360^\circ \times (-1) + 60^\circ$이므로 두 각의 동경은 $60^\circ$의 동경과 같은 위치에 있습니다.

## 호도법

**정의.** 반지름의 길이가 $r$인 원에서, 길이가 $r$인 호에 대한 중심각의 크기를 **1라디안**(radian)이라고 합니다. 이렇게 각을 재는 방법이 **호도법**입니다.

## 유도 과정

**1단계. 1라디안은 반지름에 관계없이 일정합니다.** 한 원에서 호의 길이는 중심각에 정비례하고, 모든 원은 서로 닮음입니다. 반지름이 $r$인 원의 둘레는 $2\pi r$이므로, 호의 길이가 $r$인 부채꼴의 중심각을 $x^\circ$라 하면

$$
\frac{x}{360} = \frac{r}{2\pi r} = \frac{1}{2\pi}
$$

입니다. $r$이 약분되어 사라지므로 $x$는 $r$에 관계없이 $x = \dfrac{180}{\pi}$으로 일정합니다.

**2단계. 60분법과의 관계.** 1단계에서

$$
1\ \text{라디안} = \frac{180^\circ}{\pi} \approx 57.3^\circ
$$

이고, 양변에 $\pi$를 곱하면

$$
\pi\ \text{라디안} = 180^\circ
$$

입니다. 그래서 $90^\circ = \dfrac{\pi}{2}$, $60^\circ = \dfrac{\pi}{3}$, $45^\circ = \dfrac{\pi}{4}$, $30^\circ = \dfrac{\pi}{6}$입니다. 호도법에서는 보통 단위 "라디안"을 생략하고 수만 씁니다.

**3단계. 호의 길이.** 반지름이 $r$, 중심각이 $\theta$(라디안)인 부채꼴의 호의 길이를 $l$이라 합시다. 호의 길이는 중심각에 정비례하고, 중심각 $1$일 때 호의 길이가 $r$이므로

$$
l = r\theta
$$

**4단계. 부채꼴의 넓이.** 넓이도 중심각에 정비례합니다. 중심각이 $2\pi$(한 바퀴)일 때 넓이가 $\pi r^2$이므로

$$
S = \pi r^2 \times \frac{\theta}{2\pi} = \frac{1}{2}r^2\theta
$$

여기에 $r\theta = l$을 대입하면 $S = \dfrac{1}{2}rl$도 얻습니다.

## 예시

**예 1.** $150^\circ = 150 \times \dfrac{\pi}{180} = \dfrac{5}{6}\pi$, $\dfrac{3}{4}\pi = \dfrac{3}{4} \times 180^\circ = 135^\circ$

**예 2.** 반지름이 $6$, 중심각이 $\dfrac{\pi}{3}$인 부채꼴에서

$$
l = 6 \times \frac{\pi}{3} = 2\pi,\quad S = \frac{1}{2} \times 6^2 \times \frac{\pi}{3} = 6\pi
$$

확인: $S = \dfrac{1}{2}rl = \dfrac{1}{2} \times 6 \times 2\pi = 6\pi$로 같습니다.

**예 3.** 호도법으로 쓴 일반각은 $2n\pi + \alpha$ ($n$은 정수)입니다. $\dfrac{13}{6}\pi = 2\pi + \dfrac{\pi}{6}$이므로 $\dfrac{13}{6}\pi$의 동경은 $\dfrac{\pi}{6}$의 동경과 같습니다.

## 자주 하는 실수

- $l = r\theta$, $S = \frac{1}{2}r^2\theta$는 $\theta$가 **라디안**일 때만 성립합니다. 도($^\circ$) 단위를 그대로 넣으면 안 됩니다.
- $\pi$는 $180^\circ$를 뜻하는 것이 아니라 "$\pi$ 라디안이 $180^\circ$와 같은 크기"라는 뜻입니다. $\pi$ 자체는 여전히 약 $3.14$인 수입니다.
