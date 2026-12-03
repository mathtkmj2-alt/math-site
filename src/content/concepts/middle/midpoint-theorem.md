---
title: 삼각형 두 변의 중점을 연결한 선분
level: middle
grade: 중2
category: 도형의 닮음
summary: 삼각형의 두 변의 중점을 연결한 선분은 나머지 한 변과 평행하고, 길이는 그 변의 절반입니다. SAS 닮음으로 정당화합니다.
formula: '\begin{aligned}&\overline{AM} = \overline{MB},\ \overline{AN} = \overline{NC} \\ &\Rightarrow \overline{MN} \parallel \overline{BC},\quad \overline{MN} = \dfrac{1}{2}\overline{BC}\end{aligned}'
formulas:
  - name: 삼각형의 중점연결정리
    tex: '\begin{aligned}&\overline{AM} = \overline{MB},\ \overline{AN} = \overline{NC} \\ &\Rightarrow \overline{MN} \parallel \overline{BC},\quad \overline{MN} = \dfrac{1}{2}\overline{BC}\end{aligned}'
points:
  - '역: $\overline{AB}$의 중점 $M$을 지나 $\overline{BC}$에 평행한 직선은 $\overline{AC}$의 중점을 지남'
  - '어떤 사각형이든 네 변의 중점을 차례로 이으면 **평행사변형**'
order: 232
prerequisites: [middle/triangle-proportionality, middle/triangle-similarity]
---

## 성질

1. $\triangle ABC$에서 두 변 $\overline{AB}$, $\overline{AC}$의 중점을 각각 $M$, $N$이라 하면

$$
\overline{MN} \parallel \overline{BC}, \quad \overline{MN} = \frac{1}{2}\overline{BC}
$$

2. (역 방향) $\overline{AB}$의 중점 $M$을 지나 $\overline{BC}$에 평행한 직선이 $\overline{AC}$와 만나는 점을 $N$이라 하면, $N$은 $\overline{AC}$의 중점입니다.

## 왜 그럴까? (성질 1)

**1단계.** $M$, $N$이 중점이므로

$$
\overline{AM} : \overline{AB} = 1 : 2, \quad \overline{AN} : \overline{AC} = 1 : 2
$$

**2단계.** $\triangle AMN$과 $\triangle ABC$에서 두 쌍의 대응변의 길이의 비가 $1 : 2$로 같고, 그 끼인각 $\angle A$는 공통입니다. 따라서

$$
\triangle AMN \backsim \triangle ABC \quad (\text{SAS 닮음})
$$

**3단계.** 닮음비가 $1 : 2$이므로 대응변 $\overline{MN}$과 $\overline{BC}$의 비도 $1 : 2$입니다. 즉 $\overline{MN} = \dfrac{1}{2}\overline{BC}$입니다.

**4단계.** 대응각이 같으므로 $\angle AMN = \angle ABC$입니다. 이 두 각은 두 직선 $MN$, $BC$가 직선 $AB$와 만나서 생기는 **동위각**이고, 동위각의 크기가 같으면 두 직선은 평행하므로 $\overline{MN} \parallel \overline{BC}$입니다.

## 왜 그럴까? (성질 2)

$\overline{MN} \parallel \overline{BC}$이므로 삼각형과 평행선의 성질에 따라

$$
\overline{AN} : \overline{NC} = \overline{AM} : \overline{MB} = 1 : 1
$$

따라서 $\overline{AN} = \overline{NC}$이고, $N$은 $\overline{AC}$의 중점입니다. 이때 성질 1에 의해 $\overline{MN} = \dfrac{1}{2}\overline{BC}$도 성립합니다.

## 활용: 사각형의 각 변의 중점을 이은 사각형

어떤 사각형 $ABCD$든 네 변 $\overline{AB}$, $\overline{BC}$, $\overline{CD}$, $\overline{DA}$의 중점 $P$, $Q$, $R$, $S$를 차례로 이으면 **평행사변형**이 됩니다.

**1단계.** 대각선 $\overline{AC}$를 긋습니다. $\triangle ABC$에서 $P$, $Q$는 두 변의 중점이므로

$$
\overline{PQ} \parallel \overline{AC}, \quad \overline{PQ} = \frac{1}{2}\overline{AC}
$$

**2단계.** $\triangle ACD$에서 $S$, $R$은 두 변의 중점이므로

$$
\overline{SR} \parallel \overline{AC}, \quad \overline{SR} = \frac{1}{2}\overline{AC}
$$

**3단계.** 따라서 $\overline{PQ} \parallel \overline{SR}$이고 $\overline{PQ} = \overline{SR}$입니다. 한 쌍의 대변이 평행하고 그 길이가 같으므로 $\square PQRS$는 평행사변형입니다.

## 예시

**예 1.** $\triangle ABC$에서 $\overline{BC} = 10\,\text{cm}$이고 $M$, $N$이 $\overline{AB}$, $\overline{AC}$의 중점이면 $\overline{MN} = 5\,\text{cm}$입니다.

**예 2.** 세 변의 길이가 $6$, $8$, $10$인 삼각형에서 각 변의 중점을 이어 만든 삼각형의 세 변은 각 변의 절반인 $3$, $4$, $5$이고, 둘레는 $12$로 처음 둘레 $24$의 절반입니다.

## 자주 하는 실수

- 중점을 연결한 선분을 그와 평행한 변이 아닌 다른 변의 절반으로 쓰기: $\overline{MN}$은 $M$, $N$이 **없는** 변 $\overline{BC}$의 절반입니다.
- 성질 2를 쓸 때 평행 조건을 확인하지 않기.
