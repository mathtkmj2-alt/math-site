---
title: 삼각형의 내심
level: middle
grade: 중2
category: 삼각형의 성질
summary: 삼각형의 세 변에 모두 접하는 원이 내접원이고, 그 중심이 내심입니다. 내심은 세 내각의 이등분선의 교점이며, 세 변까지의 거리가 모두 같습니다.
formula: '\begin{aligned}&\overline{ID} = \overline{IE} = \overline{IF} = r \\ &\angle IAD = \angle IAF,\ \angle IBD = \angle IBE \\ &\angle ICE = \angle ICF\end{aligned}'
formulas:
  - name: 내심에서 세 변까지의 거리
    tex: '\overline{ID} = \overline{IE} = \overline{IF} = r'
    note: '점 $I$가 $\triangle ABC$의 내심이고 $D$, $E$, $F$가 내접원과 세 변 $\overline{AB}$, $\overline{BC}$, $\overline{CA}$의 접점일 때 ($r$: 내접원의 반지름)'
  - name: 내심은 세 내각의 이등분선의 교점
    tex: '\begin{aligned}&\angle IAB = \angle IAC,\ \angle IBA = \angle IBC \\ &\angle ICB = \angle ICA\end{aligned}'
  - name: 원의 접선과 반지름
    tex: '\overline{OT} \perp l'
    note: '원 $O$의 접선 $l$은 접점 $T$를 지나는 반지름과 수직'
points:
  - '**접선**: 원과 한 점에서 만나는 직선, **접점**: 원과 접선이 만나는 점'
  - '**내접**: 원이 다각형의 모든 변에 접할 때 원이 다각형에 내접한다고 함. **내접원**: 삼각형의 세 변에 모두 접하는 원, **내심**: 내접원의 중심 $I$'
  - '내심 = 세 **내각의 이등분선**의 교점 = 세 **변**에 이르는 거리가 같은 점'
  - '내심은 삼각형의 모양과 상관없이 항상 삼각형의 **내부**에 있음'
  - '$\triangle IAD \equiv \triangle IAF$, $\triangle IBD \equiv \triangle IBE$, $\triangle ICE \equiv \triangle ICF$ (RHA 합동)'
  - '이등변삼각형의 외심과 내심은 모두 **꼭지각의 이등분선** 위에 있고, 정삼각형의 외심과 내심은 **일치**'
order: 222
figure: |
  size 300 260
  point A 5 12 n
  point B 0 0 sw
  point C 14 0 se
  point I 6 4 w dot
  point D 2.3077 5.5385 nw
  point E 6 0 s
  point F 9.2 6.4 ne
  poly A-B-C
  circle I 4
  seg I-D I-E I-F
  dash I-A I-B I-C
  right A D I
  right C E I
  right C F I
  angle B A I 1
  angle I A C 1
  angle C B I 2
  angle I B A 2
  angle A C I 3
  angle I C B 3
prerequisites: [middle/angle-bisector-property, middle/right-triangle-congruence, middle/circumcenter]
---

## 개념

**접선과 접점** 원 $O$와 직선 $l$이 한 점에서 만날 때 직선 $l$은 원 $O$에 접한다고 하고, $l$을 **접선**, 만나는 점 $T$를 **접점**이라고 합니다. 원의 접선은 그 접점을 지나는 반지름과 수직입니다.

```figure
caption 원 O의 접선 l, 접점 T, OT ⊥ l
point O 0 0 n dot
point T 0 -2 s
point P -3.5 -2 -
point Q 3.5 -2 -
point L 3.5 -2 e "l"
circle O 2
seg P-Q O-T
right O T Q
```

**내접원과 내심** 원이 다각형의 모든 변에 접할 때 원이 다각형에 **내접**한다고 합니다. 삼각형의 세 변에 모두 접하는 원을 **내접원**, 그 중심을 **내심**이라 하고 보통 $I$로 나타냅니다. 접선은 접점을 지나는 반지름과 수직이므로, 내심에서 세 변에 내린 수선의 길이 $\overline{ID}$, $\overline{IE}$, $\overline{IF}$가 모두 내접원의 반지름 $r$입니다.

내심은 세 내각의 이등분선의 교점이고, 삼각형의 모양과 상관없이 항상 삼각형의 내부에 있습니다.

## 왜 그럴까?

**1단계.** $\triangle ABC$에서 $\angle A$와 $\angle B$의 이등분선의 교점을 $I$라 하고, $I$에서 $\overline{AB}$, $\overline{BC}$, $\overline{CA}$에 내린 수선의 발을 각각 $D$, $E$, $F$라고 합니다.

```figure
caption ∠A, ∠B의 이등분선의 교점 I
point A 5 12 n
point B 0 0 sw
point C 14 0 se
point I 6 4 w
point D 2.3077 5.5385 nw
point E 6 0 s
point F 9.2 6.4 ne
poly A-B-C
seg A-I B-I
seg I-D I-E I-F
right A D I
right C E I
right C F I
angle B A I 1
angle I A C 1
angle C B I 2
angle I B A 2
ticks 1 I-D I-E I-F
```

**2단계.** [각의 이등분선 위의 점에서 각의 두 변까지의 거리는 같으므로](../angle-bisector-property/)

- 점 $I$는 $\angle A$의 이등분선 위에 있으므로 $\overline{ID} = \overline{IF}$
- 점 $I$는 $\angle B$의 이등분선 위에 있으므로 $\overline{ID} = \overline{IE}$

따라서 $\overline{ID} = \overline{IE} = \overline{IF}$입니다.

**3단계.** $\triangle ICE$(파랑)와 $\triangle ICF$(주황)에서 $\angle IEC = \angle IFC = 90^\circ$, $\overline{IC}$는 공통(빗변), $\overline{IE} = \overline{IF}$이므로 **RHS 합동**입니다. 따라서 $\angle ICE = \angle ICF$, 즉 $\overline{CI}$는 $\angle C$의 이등분선입니다.

```figure
caption IE = IF이면 CI는 ∠C의 이등분선
point A 5 12 n
point B 0 0 sw
point C 14 0 se
point I 6 4 w
point E 6 0 s
point F 9.2 6.4 ne
fill I-C-E 1
fill I-C-F 2
poly A-B-C
seg I-C I-E I-F
right C E I
right C F I
ticks 1 I-E I-F
angle A C I 1
angle I C B 1
```

**4단계.** 그러므로 세 내각의 이등분선은 한 점 $I$에서 만나고, $I$를 중심으로 반지름이 $\overline{ID}$인 원은 세 변에 모두 접합니다. 이 원이 내접원이고 $I$가 내심입니다. (맨 위 그림)

## 이등변삼각형과 정삼각형

이등변삼각형에서 꼭지각의 이등분선은 밑변의 수직이등분선이기도 하므로, 외심 $O$와 내심 $I$가 모두 **꼭지각의 이등분선 위**에 있습니다. 정삼각형은 세 각의 이등분선이 각각 대변의 수직이등분선이므로 외심과 내심이 **일치**합니다.

```figure
caption 이등변삼각형 (AB = AC): O와 I는 모두 AD 위
point A 0 6 n
point B -3 0 sw
point C 3 0 se
point D 0 0 s
point O 0 2.25 e dot
point I 0 1.854 w dot
poly A-B-C
seg A-D
ticks 1 A-B A-C
right A D C
circle I 1.854 dash
```

```figure
caption 정삼각형: 외심과 내심이 일치
point A 0 5.196 n
point B -3 0 sw
point C 3 0 se
point O 0 1.732 - dot
text 0 1.05 "O = I"
poly A-B-C
ticks 1 A-B B-C C-A
circle O through A dash
circle O 1.732 dash
```

## 외심과 내심 비교

| | 외심 $O$ | 내심 $I$ |
|---|---|---|
| 뜻 | 외접원의 중심 | 내접원의 중심 |
| 교점 | 세 변의 수직이등분선 | 세 내각의 이등분선 |
| 같은 거리 | 세 꼭짓점까지 $\overline{OA} = \overline{OB} = \overline{OC}$ | 세 변까지 $\overline{ID} = \overline{IE} = \overline{IF}$ |
| 위치 | 예각: 내부, 직각: 빗변의 중점, 둔각: 외부 | 항상 내부 |
| 합동인 삼각형 | $\triangle OAD \equiv \triangle OBD$ 등 (RHS) | $\triangle IAD \equiv \triangle IAF$ 등 (RHA) |
| 각의 크기 | $\angle BOC = 2\angle A$ | $\angle BIC = 90^\circ + \frac{1}{2}\angle A$ |

각의 크기에 대한 자세한 내용은 [삼각형의 외심과 각의 크기](../circumcenter-angles/), [삼각형의 내심과 각의 크기](../incenter-angles/)에 있습니다. 두 경우 모두 그림의 $\angle x + \angle y + \angle z = 90^\circ$도 성립합니다.
