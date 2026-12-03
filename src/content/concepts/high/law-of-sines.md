---
title: 사인법칙
level: high
grade: 대수
category: 삼각함수
summary: 삼각형에서 각 변의 길이를 마주 보는 각의 사인 값으로 나눈 값은 모두 같고, 그 값은 외접원의 지름과 같습니다.
formula: '\begin{aligned}&\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R \\ &a = 2R\sin A,\quad \sin A = \frac{a}{2R} \\ &a : b : c = \sin A : \sin B : \sin C\end{aligned}'
formulas:
  - name: 사인법칙
    tex: '\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R'
  - name: 사인법칙의 변형
    tex: 'a = 2R\sin A,\quad \sin A = \frac{a}{2R}'
  - name: 세 변의 길이의 비
    tex: 'a : b : c = \sin A : \sin B : \sin C'
points:
  - '$A, B, C$는 세 각, $a, b, c$는 각각의 대변의 길이, $R$은 외접원의 반지름'
  - '한 변과 두 각을 알 때, 두 변과 끼인각이 아닌 한 각을 알 때, 외접원의 반지름이 나올 때 씀'
order: 3022
prerequisites: [high/trig-functions, middle/inscribed-angle, middle/circumcenter]
---

## 공식

삼각형 $ABC$에서 세 각의 크기를 $A,\ B,\ C$, 그 대변의 길이를 각각 $a,\ b,\ c$라 하고, 외접원의 반지름을 $R$이라 하면

$$
\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R
$$

이것을 **사인법칙**이라고 합니다. 다음처럼 바꾸어 쓰기도 합니다.

$$
\begin{aligned}
&a = 2R\sin A,\quad \sin A = \frac{a}{2R} \\
&a : b : c = \sin A : \sin B : \sin C
\end{aligned}
$$

## 유도 과정

$\dfrac{a}{\sin A} = 2R$, 즉 $\sin A = \dfrac{a}{2R}$만 보이면 됩니다. $B$, $C$에 대해서도 똑같이 하면 세 값이 모두 $2R$로 같아집니다. 외접원의 중심을 $O$라 하고, 각 $A$가 예각·직각·둔각인 세 경우로 나눕니다.

**1단계. 공통 준비.** 점 $B$에서 중심 $O$를 지나는 지름을 긋고, 그 지름이 원과 다시 만나는 점을 $A'$이라 합니다. 그러면 $BA' = 2R$입니다. 또 $BA'$이 지름이므로, 원 위의 점 $C$에 대해 반원에 대한 원주각 $\angle BCA' = 90^\circ$입니다.

**2단계. $A$가 예각일 때.** 이때 점 $A'$은 현 $BC$에 대하여 점 $A$와 같은 쪽 호 위에 있습니다. 같은 호 $BC$에 대한 원주각이므로 $\angle BA'C = \angle A$입니다. 직각삼각형 $A'BC$에서

$$
\sin A = \sin(\angle BA'C) = \frac{BC}{BA'} = \frac{a}{2R}
$$

**3단계. $A$가 직각일 때.** 반원에 대한 원주각이 직각이므로 $BC$ 자체가 지름이고 $a = 2R$입니다. $\sin 90^\circ = 1$이므로

$$
\sin A = 1 = \frac{a}{2R}
$$

**4단계. $A$가 둔각일 때.** 이때 점 $A'$은 현 $BC$에 대하여 $A$의 반대쪽 호 위에 있습니다. 사각형 $ABA'C$는 원에 내접하므로 마주 보는 두 각의 합이 $180^\circ$이고, $\angle BA'C = 180^\circ - A$입니다. 직각삼각형 $A'BC$에서

$$
\sin(180^\circ - A) = \frac{a}{2R}
$$

**5단계. $\sin(180^\circ - A) = \sin A$ 확인.** 단위원에서 각 $\theta$의 동경과 $180^\circ - \theta$의 동경은 $y$축에 대하여 대칭이므로 두 점의 $y$좌표가 같습니다. 따라서 $\sin(180^\circ - A) = \sin A$이고, 4단계에서도 $\sin A = \dfrac{a}{2R}$입니다.

**6단계. 정리.** 세 경우 모두 $\dfrac{a}{\sin A} = 2R$입니다. 같은 방법으로 $\dfrac{b}{\sin B} = 2R$, $\dfrac{c}{\sin C} = 2R$이므로 사인법칙이 성립합니다.

## 언제 쓸까?

- **한 변과 두 각**을 알 때 나머지 변을 구할 때
- **두 변과 그 끼인각이 아닌 한 각**을 알 때 다른 각을 구할 때
- 외접원의 반지름이 나올 때

## 예시

**예 1.** $a = 4,\ A = 45^\circ,\ B = 60^\circ$일 때 $b$와 $R$을 구해 봅시다.

$$
b = \frac{a\sin B}{\sin A} = \frac{4 \times \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = 2\sqrt{6}
$$

$$
2R = \frac{4}{\sin 45^\circ} = 4\sqrt{2},\quad R = 2\sqrt{2}
$$

**예 2.** $A : B : C = 1 : 1 : 4$인 삼각형에서 $A = B = 30^\circ$, $C = 120^\circ$이므로

$$
\begin{aligned}
a : b : c &= \sin 30^\circ : \sin 30^\circ : \sin 120^\circ \\
&= \tfrac{1}{2} : \tfrac{1}{2} : \tfrac{\sqrt{3}}{2} = 1 : 1 : \sqrt{3}
\end{aligned}
$$

**예 3. 실생활.** 강 건너편의 나무 $C$까지의 거리를 재려고 강가에 $AB = 100\,\text{m}$를 잡았더니 $\angle A = 75^\circ$, $\angle B = 60^\circ$였습니다. $C = 45^\circ$이므로

$$
AC = \frac{100 \times \sin 60^\circ}{\sin 45^\circ} = 50\sqrt{6} \approx 122.5\,(\text{m})
$$

> 참고: 두 변과 끼인각이 아닌 한 각이 주어지면 $\sin B$ 값 하나에 대응하는 각이 예각과 둔각 두 개일 수 있으므로, 삼각형의 각의 합이 $180^\circ$인지 꼭 확인합니다.

## 자주 하는 실수

- 사인법칙의 값은 외접원의 **반지름**이 아니라 **지름** $2R$입니다.
- 변 $a$와 짝이 되는 각은 $a$의 **맞은편 각** $A$입니다. 이웃한 각과 짝짓지 않도록 합니다.
