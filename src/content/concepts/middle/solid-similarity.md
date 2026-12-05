---
title: 입체도형의 닮음
level: middle
grade: 중2
category: 도형의 닮음
summary: 닮은 두 입체도형은 대응하는 모서리의 길이의 비가 일정하고 대응하는 면은 닮은 도형입니다. 원기둥·원뿔·구의 닮음비는 높이, 반지름, 모선의 길이의 비로 구합니다.
formula: '\begin{aligned}&\overline{AB} : \overline{A''B''} = \overline{BC} : \overline{B''C''} = \cdots \\ &(\text{닮음비}) = (\text{대응하는 모서리의 길이의 비})\end{aligned}'
formulas:
  - name: 대응하는 모서리의 길이의 비는 일정 (닮음비)
    tex: '\begin{aligned}&\overline{AB} : \overline{A''B''} = \overline{BC} : \overline{B''C''} \\ &= \overline{AE} : \overline{A''E''} = \cdots\end{aligned}'
  - name: 대응하는 면은 닮은 도형
    tex: '\square ABFE \backsim \square A''B''F''E'''
  - name: 원기둥·원뿔의 닮음비
    tex: '\begin{aligned}&(\text{닮음비}) = (\text{높이의 비}) \\ &= (\text{밑면의 반지름의 길이의 비})\end{aligned}'
    note: '원뿔은 모선의 길이의 비도 닮음비와 같음'
  - name: 구의 닮음비
    tex: '(\text{닮음비}) = (\text{반지름의 길이의 비})'
points:
  - '닮은 두 입체도형에서 ① 대응하는 **모서리의 길이의 비는 일정**하고 ② 대응하는 **면은 닮은 도형**'
  - '**닮음비**: 닮은 두 입체도형에서 대응하는 모서리의 길이의 비 (높이, 반지름의 길이 등의 비로도 구함)'
  - '**항상 닮은 입체도형**: 두 구, 면의 개수가 같은 두 정다면체 (정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체끼리)'
  - '두 직육면체, 두 원기둥, 두 원뿔, 두 삼각기둥, 두 원뿔대 등은 닮음이 아닐 수도 있음'
order: 235
figure: |
  point sA 0.000 2.000 nw "A"
  point sB 4.000 2.000 e "B"
  point sC 5.200 2.900 ne "C"
  point sD 1.200 2.900 nw "D"
  point sE 0.000 0.000 sw "E"
  point sF 4.000 0.000 se "F"
  point sG 5.200 0.900 e "G"
  point sH 1.200 0.900 ne "H"
  poly sA-sB-sF-sE
  seg sB-sC sC-sG sG-sF sA-sD sD-sC
  dash sE-sH sH-sG sH-sD
  point tA 9.000 3.000 nw "A'"
  point tB 15.000 3.000 e "B'"
  point tC 16.800 4.350 ne "C'"
  point tD 10.800 4.350 nw "D'"
  point tE 9.000 0.000 sw "E'"
  point tF 15.000 0.000 se "F'"
  point tG 16.800 1.350 e "G'"
  point tH 10.800 1.350 ne "H'"
  poly tA-tB-tF-tE
  seg tB-tC tC-tG tG-tF tA-tD tD-tC
  dash tE-tH tH-tG tH-tD
prerequisites: [middle/similarity, middle/polyhedra-solids-of-revolution]
---

## 개념

평면도형과 마찬가지로, 한 입체도형을 일정한 비율로 확대하거나 축소한 것이 다른 입체도형과 합동이면 두 입체도형은 **닮음**입니다. 기호 $\backsim$와 대응점·대응변(모서리)·대응면의 뜻도 평면도형과 같습니다.

```figure
caption 직육면체 ABCD-EFGH를 1.5배 확대하면 A'B'C'D'-E'F'G'H'
size 330 170
point sA 0.000 2.000 nw "A"
point sB 4.000 2.000 e "B"
point sC 5.200 2.900 ne "C"
point sD 1.200 2.900 nw "D"
point sE 0.000 0.000 sw "E"
point sF 4.000 0.000 se "F"
point sG 5.200 0.900 e "G"
point sH 1.200 0.900 ne "H"
poly sA-sB-sF-sE
seg sB-sC sC-sG sG-sF sA-sD sD-sC
dash sE-sH sH-sG sH-sD
point tA 9.000 3.000 nw "A'"
point tB 15.000 3.000 e "B'"
point tC 16.800 4.350 ne "C'"
point tD 10.800 4.350 nw "D'"
point tE 9.000 0.000 sw "E'"
point tF 15.000 0.000 se "F'"
point tG 16.800 1.350 e "G'"
point tH 10.800 1.350 ne "H'"
poly tA-tB-tF-tE
seg tB-tC tC-tG tG-tF tA-tD tD-tC
dash tE-tH tH-tG tH-tD
fill sA-sB-sF-sE 1
fill tA-tB-tF-tE 2
label sE-sF "4"
label sA-sE "2"
text 5.0 -0.05 "2"
label tE-tF "6"
label tA-tE "3"
text 16.3 0.15 "3"
```

## 입체도형에서 닮음의 성질

닮은 두 입체도형에서

1. **대응하는 모서리의 길이의 비는 일정합니다.** 위 그림에서

$$
\begin{aligned}
&\overline{EF} : \overline{E'F'} = 4 : 6 = 2 : 3 \\
&\overline{AE} : \overline{A'E'} = 2 : 3 \\
&\overline{FG} : \overline{F'G'} = 2 : 3
\end{aligned}
$$

이고, 다른 모든 대응하는 모서리의 비도 $2 : 3$입니다.

2. **대응하는 면은 닮은 도형입니다.** 예를 들어 앞면끼리 $\square ABFE \backsim \square A'B'F'E'$이고, 윗면끼리 $\square ABCD \backsim \square A'B'C'D'$입니다.

닮은 두 입체도형에서 대응하는 모서리의 길이의 비를 **닮음비**라고 합니다. 위 두 직육면체의 닮음비는 $2 : 3$입니다.

## 왜 그럴까?

**1단계.** 입체도형을 $k$배 확대하면 모든 길이가 똑같이 $k$배가 됩니다. 그래서 모든 모서리의 길이가 $k$배가 되고, 대응하는 모서리의 비는 모두 $1 : k$로 같습니다.

**2단계.** 각 면은 평면도형이고, 그 면의 변(모서리)들도 모두 $k$배가 되며 모서리 사이의 각은 그대로입니다. 즉 각 면도 $k$배 확대된 평면도형이므로, 대응하는 면끼리 닮음이고 그 닮음비도 $1 : k$입니다.

## 원기둥, 원뿔, 구의 닮음비

원기둥, 원뿔, 구처럼 모서리가 없는 회전체는 **길이**끼리 비교해서 닮음비를 구합니다.

```figure
caption 닮은 두 원뿔: 높이의 비 = 반지름의 길이의 비 = 2 : 3
size 300 190
point pV 0.000 4.000 -
point pO 0.000 0.000 -
point pu0 2.000 0.000 -
point pl0 2.000 0.000 -
point pu1 1.962 0.117 -
point pl1 1.962 -0.117 -
point pu2 1.848 0.230 -
point pl2 1.848 -0.230 -
point pu3 1.663 0.333 -
point pl3 1.663 -0.333 -
point pu4 1.414 0.424 -
point pl4 1.414 -0.424 -
point pu5 1.111 0.499 -
point pl5 1.111 -0.499 -
point pu6 0.765 0.554 -
point pl6 0.765 -0.554 -
point pu7 0.390 0.588 -
point pl7 0.390 -0.588 -
point pu8 0.000 0.600 -
point pl8 0.000 -0.600 -
point pu9 -0.390 0.588 -
point pl9 -0.390 -0.588 -
point pu10 -0.765 0.554 -
point pl10 -0.765 -0.554 -
point pu11 -1.111 0.499 -
point pl11 -1.111 -0.499 -
point pu12 -1.414 0.424 -
point pl12 -1.414 -0.424 -
point pu13 -1.663 0.333 -
point pl13 -1.663 -0.333 -
point pu14 -1.848 0.230 -
point pl14 -1.848 -0.230 -
point pu15 -1.962 0.117 -
point pl15 -1.962 -0.117 -
point pu16 -2.000 0.000 -
point pl16 -2.000 -0.000 -
seg pl0-pl1 pl1-pl2 pl2-pl3 pl3-pl4 pl4-pl5 pl5-pl6 pl6-pl7 pl7-pl8 pl8-pl9 pl9-pl10 pl10-pl11 pl11-pl12 pl12-pl13 pl13-pl14 pl14-pl15 pl15-pl16
dash pu0-pu1 pu1-pu2 pu2-pu3 pu3-pu4 pu4-pu5 pu5-pu6 pu6-pu7 pu7-pu8 pu8-pu9 pu9-pu10 pu10-pu11 pu11-pu12 pu12-pu13 pu13-pu14 pu14-pu15 pu15-pu16
seg pV-pl0 pV-pl16
dash pV-pO pO-pl0
point qV 6.000 6.000 -
point qO 6.000 0.000 -
point qu0 9.000 0.000 -
point ql0 9.000 0.000 -
point qu1 8.942 0.176 -
point ql1 8.942 -0.176 -
point qu2 8.772 0.344 -
point ql2 8.772 -0.344 -
point qu3 8.494 0.500 -
point ql3 8.494 -0.500 -
point qu4 8.121 0.636 -
point ql4 8.121 -0.636 -
point qu5 7.667 0.748 -
point ql5 7.667 -0.748 -
point qu6 7.148 0.831 -
point ql6 7.148 -0.831 -
point qu7 6.585 0.883 -
point ql7 6.585 -0.883 -
point qu8 6.000 0.900 -
point ql8 6.000 -0.900 -
point qu9 5.415 0.883 -
point ql9 5.415 -0.883 -
point qu10 4.852 0.831 -
point ql10 4.852 -0.831 -
point qu11 4.333 0.748 -
point ql11 4.333 -0.748 -
point qu12 3.879 0.636 -
point ql12 3.879 -0.636 -
point qu13 3.506 0.500 -
point ql13 3.506 -0.500 -
point qu14 3.228 0.344 -
point ql14 3.228 -0.344 -
point qu15 3.058 0.176 -
point ql15 3.058 -0.176 -
point qu16 3.000 0.000 -
point ql16 3.000 -0.000 -
seg ql0-ql1 ql1-ql2 ql2-ql3 ql3-ql4 ql4-ql5 ql5-ql6 ql6-ql7 ql7-ql8 ql8-ql9 ql9-ql10 ql10-ql11 ql11-ql12 ql12-ql13 ql13-ql14 ql14-ql15 ql15-ql16
dash qu0-qu1 qu1-qu2 qu2-qu3 qu3-qu4 qu4-qu5 qu5-qu6 qu6-qu7 qu7-qu8 qu8-qu9 qu9-qu10 qu10-qu11 qu11-qu12 qu12-qu13 qu13-qu14 qu14-qu15 qu15-qu16
seg qV-ql0 qV-ql16
dash qV-qO qO-ql0
label pV-pO "4" in
text 1.0 0.7 "2"
label qV-qO "6" in
text 7.5 1.0 "3"
```

- **원기둥**: (닮음비) $=$ (높이의 비) $=$ (밑면의 반지름의 길이의 비)
- **원뿔**: (닮음비) $=$ (높이의 비) $=$ (모선의 길이의 비) $=$ (밑면의 반지름의 길이의 비)
- **구**: (닮음비) $=$ (반지름의 길이의 비)

두 원기둥(또는 두 원뿔)은 **높이와 반지름의 길이의 비가 같을 때만** 닮음입니다. 예를 들어 반지름 $2$, 높이 $4$인 원기둥과 반지름 $3$, 높이 $5$인 원기둥은 $2 : 3 \neq 4 : 5$이므로 닮음이 아닙니다.

## 항상 닮은 입체도형

```figure
caption 두 구는 항상 닮음 (닮음비는 반지름의 길이의 비)
size 260 150
point mO 0 0 -
point mR 1.5 0 -
circle mO 1.5
seg mO-mR
point mu0 1.500 0.000 -
point ml0 1.500 -0.000 -
point mu1 1.471 0.088 -
point ml1 1.471 -0.088 -
point mu2 1.386 0.172 -
point ml2 1.386 -0.172 -
point mu3 1.247 0.250 -
point ml3 1.247 -0.250 -
point mu4 1.061 0.318 -
point ml4 1.061 -0.318 -
point mu5 0.833 0.374 -
point ml5 0.833 -0.374 -
point mu6 0.574 0.416 -
point ml6 0.574 -0.416 -
point mu7 0.293 0.441 -
point ml7 0.293 -0.441 -
point mu8 0.000 0.450 -
point ml8 0.000 -0.450 -
point mu9 -0.293 0.441 -
point ml9 -0.293 -0.441 -
point mu10 -0.574 0.416 -
point ml10 -0.574 -0.416 -
point mu11 -0.833 0.374 -
point ml11 -0.833 -0.374 -
point mu12 -1.061 0.318 -
point ml12 -1.061 -0.318 -
point mu13 -1.247 0.250 -
point ml13 -1.247 -0.250 -
point mu14 -1.386 0.172 -
point ml14 -1.386 -0.172 -
point mu15 -1.471 0.088 -
point ml15 -1.471 -0.088 -
point mu16 -1.500 0.000 -
point ml16 -1.500 -0.000 -
seg ml0-ml1 ml1-ml2 ml2-ml3 ml3-ml4 ml4-ml5 ml5-ml6 ml6-ml7 ml7-ml8 ml8-ml9 ml9-ml10 ml10-ml11 ml11-ml12 ml12-ml13 ml13-ml14 ml14-ml15 ml15-ml16
dash mu0-mu1 mu1-mu2 mu2-mu3 mu3-mu4 mu4-mu5 mu5-mu6 mu6-mu7 mu7-mu8 mu8-mu9 mu9-mu10 mu10-mu11 mu11-mu12 mu12-mu13 mu13-mu14 mu14-mu15 mu15-mu16
point mc 0 0 - dot
point kO 5 0 -
point kR 7.5 0 -
circle kO 2.5
seg kO-kR
point ku0 7.500 0.000 -
point kl0 7.500 -0.000 -
point ku1 7.452 0.146 -
point kl1 7.452 -0.146 -
point ku2 7.310 0.287 -
point kl2 7.310 -0.287 -
point ku3 7.079 0.417 -
point kl3 7.079 -0.417 -
point ku4 6.768 0.530 -
point kl4 6.768 -0.530 -
point ku5 6.389 0.624 -
point kl5 6.389 -0.624 -
point ku6 5.957 0.693 -
point kl6 5.957 -0.693 -
point ku7 5.488 0.736 -
point kl7 5.488 -0.736 -
point ku8 5.000 0.750 -
point kl8 5.000 -0.750 -
point ku9 4.512 0.736 -
point kl9 4.512 -0.736 -
point ku10 4.043 0.693 -
point kl10 4.043 -0.693 -
point ku11 3.611 0.624 -
point kl11 3.611 -0.624 -
point ku12 3.232 0.530 -
point kl12 3.232 -0.530 -
point ku13 2.921 0.417 -
point kl13 2.921 -0.417 -
point ku14 2.690 0.287 -
point kl14 2.690 -0.287 -
point ku15 2.548 0.146 -
point kl15 2.548 -0.146 -
point ku16 2.500 0.000 -
point kl16 2.500 -0.000 -
seg kl0-kl1 kl1-kl2 kl2-kl3 kl3-kl4 kl4-kl5 kl5-kl6 kl6-kl7 kl7-kl8 kl8-kl9 kl9-kl10 kl10-kl11 kl11-kl12 kl12-kl13 kl13-kl14 kl14-kl15 kl15-kl16
dash ku0-ku1 ku1-ku2 ku2-ku3 ku3-ku4 ku4-ku5 ku5-ku6 ku6-ku7 ku7-ku8 ku8-ku9 ku9-ku10 ku10-ku11 ku11-ku12 ku12-ku13 ku13-ku14 ku14-ku15 ku15-ku16
point kc 5 0 - dot
text 0.75 0.75 "1.5"
text 6.25 1.05 "2.5"
```

1. **두 구**: 모양이 하나뿐이고 크기만 반지름으로 정해지므로 항상 닮음입니다. 위 그림의 두 구의 닮음비는 $1.5 : 2.5 = 3 : 5$입니다.
2. **면의 개수가 같은 두 정다면체**: 정다면체는 정사면체, 정육면체, 정팔면체, 정십이면체, 정이십면체의 5가지뿐이고, 같은 종류끼리는 모든 면이 합동인 정다각형이고 모든 모서리의 길이가 같으므로 항상 닮음입니다. (예: 두 정육면체)

반면 두 직육면체, 두 원기둥, 두 원뿔, 두 삼각기둥, 두 원뿔대 등은 가로·세로·높이 또는 반지름·높이의 비가 다를 수 있으므로 항상 닮음이라고 할 수 없습니다.
