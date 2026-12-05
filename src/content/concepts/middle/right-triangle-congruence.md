---
title: 직각삼각형의 합동 조건
level: middle
grade: 중2
category: 도형의 성질
summary: 두 직각삼각형은 빗변의 길이와 한 예각의 크기가 같거나(RHA), 빗변의 길이와 다른 한 변의 길이가 같으면(RHS) 합동입니다.
formula: '\angle C = \angle F = 90^\circ'
formulas:
  - name: RHA 합동
    tex: '\overline{AB} = \overline{DE},\ \angle B = \angle E'
    note: '빗변의 길이와 한 예각의 크기가 각각 같으면 $\triangle ABC \equiv \triangle DEF$'
  - name: RHS 합동
    tex: '\overline{AB} = \overline{DE},\ \overline{AC} = \overline{DF}'
    note: '빗변의 길이와 다른 한 변의 길이가 각각 같으면 $\triangle ABC \equiv \triangle DEF$'
points:
  - '두 공식 모두 $\angle C = \angle F = 90^\circ$인 두 직각삼각형 $ABC$, $DEF$에서 성립 (빗변은 $\overline{AB}$, $\overline{DE}$)'
  - '**R**: 직각(Right angle), **H**: 빗변(Hypotenuse), **A**: 각(Angle), **S**: 변(Side)'
  - '직각삼각형에서만 쓰는 조건이며, 반드시 **빗변**이 같아야 함'
  - '각의 이등분선 위의 점에서 두 변까지의 거리가 같다는 성질(내심), 원의 현·접선의 성질을 보일 때 자주 씀'
order: 217
prerequisites: [middle/triangle-congruence, middle/isosceles-triangle]
---

## 합동 조건

$\angle C = \angle F = 90^\circ$인 두 직각삼각형 $ABC$, $DEF$에서 직각과 마주 보는 변 $\overline{AB}$, $\overline{DE}$가 **빗변**입니다. 다음 중 하나를 만족하면 두 직각삼각형은 합동입니다.

1. **RHA 합동**: 빗변의 길이와 한 예각의 크기가 각각 같다.

$$
\overline{AB} = \overline{DE}, \quad \angle B = \angle E
$$

2. **RHS 합동**: 빗변의 길이와 다른 한 변의 길이가 각각 같다.

$$
\overline{AB} = \overline{DE}, \quad \overline{AC} = \overline{DF}
$$

이름의 R은 직각(Right angle), H는 빗변(Hypotenuse), A는 각(Angle), S는 변(Side)을 뜻합니다.

## 왜 그럴까? (RHA 합동)

**1단계.** 삼각형의 세 내각의 합은 $180^\circ$이고 $\angle C = \angle F = 90^\circ$이므로

$$
\begin{aligned}
\angle A &= 90^\circ - \angle B \\
\angle D &= 90^\circ - \angle E
\end{aligned}
$$

**2단계.** $\angle B = \angle E$이므로 $\angle A = \angle D$입니다.

**3단계.** 두 삼각형은 빗변 $\overline{AB} = \overline{DE}$와 그 양 끝 각 $\angle A = \angle D$, $\angle B = \angle E$가 같으므로 **ASA 합동**입니다. $\triangle ABC \equiv \triangle DEF$

## 왜 그럴까? (RHS 합동)

**1단계.** $\triangle DEF$를 옮겨서 $\overline{DF}$를 길이가 같은 $\overline{AC}$에 겹치고, 점 $E$가 직선 $AC$에 대해 $B$의 반대쪽에 오도록 놓습니다. 옮긴 점 $E$의 자리를 $E'$이라고 합니다.

**2단계.** $\angle ACB = 90^\circ$, $\angle ACE' = 90^\circ$이므로

$$
\angle BCE' = 90^\circ + 90^\circ = 180^\circ
$$

즉 세 점 $B$, $C$, $E'$은 한 직선 위에 있고, $\triangle ABE'$이 생깁니다.

**3단계.** $\overline{AB} = \overline{DE} = \overline{AE'}$이므로 $\triangle ABE'$은 이등변삼각형이고, 두 밑각의 크기가 같습니다. $\angle B = \angle E' = \angle E$

**4단계.** 이제 빗변의 길이와 한 예각의 크기가 같으므로 **RHA 합동**입니다. $\triangle ABC \equiv \triangle DEF$

## 예시

**예 1. (각의 이등분선)** $\angle XOY$의 이등분선 위의 한 점 $P$에서 두 변 $OX$, $OY$에 내린 수선의 발을 각각 $A$, $B$라고 합니다. $\triangle POA$와 $\triangle POB$에서

- $\angle PAO = \angle PBO = 90^\circ$
- $\overline{OP}$는 공통 (빗변)
- $\angle POA = \angle POB$

이므로 **RHA 합동**이고, $\overline{PA} = \overline{PB}$입니다. 즉 각의 이등분선 위의 점은 각의 두 변에서 같은 거리에 있습니다.

**예 2. (거꾸로)** $\angle XOY$의 내부의 점 $P$에서 두 변에 내린 수선의 발 $A$, $B$에 대해 $\overline{PA} = \overline{PB}$이면, $\overline{OP}$가 공통인 빗변이므로 **RHS 합동**입니다. 따라서 $\angle POA = \angle POB$이고, 점 $P$는 $\angle XOY$의 이등분선 위에 있습니다.

## 자주 하는 실수

- 빗변이 아닌 변을 H로 쓰기: RHA, RHS 모두 **빗변**이 같아야 합니다. 직각을 낀 두 변이 같다면 SAS 합동을 씁니다.
- 일반 삼각형에 RHS를 쓰기: "두 변과 끼이지 않은 한 각"이 같다고 합동이 되는 것은 그 각이 **직각**일 때뿐입니다.
