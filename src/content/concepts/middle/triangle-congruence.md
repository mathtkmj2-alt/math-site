---
title: 삼각형의 합동 조건
level: middle
grade: 중1
category: 기본 도형
summary: 두 삼각형은 세 변, 두 변과 그 끼인각, 한 변과 그 양 끝 각 중 하나만 각각 같으면 합동입니다. 이 세 조건은 삼각형을 하나로 정하는 작도 조건과 같습니다.
formula: '\triangle ABC \equiv \triangle DEF'
formulas:
  - name: 합동의 기호
    tex: '\triangle ABC \equiv \triangle DEF'
points:
  - '**합동**: 한 도형을 옮겨 다른 도형과 완전히 포갤 수 있는 관계. 대응하는 꼭짓점의 순서대로 씀'
  - '합동인 두 도형은 대응변의 길이와 대응각의 크기가 각각 같음'
  - '**SSS 합동**: 대응하는 세 변의 길이가 각각 같음'
  - '**SAS 합동**: 대응하는 두 변의 길이가 각각 같고, 그 **끼인각**의 크기가 같음'
  - '**ASA 합동**: 대응하는 한 변의 길이가 같고, 그 **양 끝 각**의 크기가 각각 같음'
order: 130
prerequisites: [middle/constructions, elementary/congruence-symmetry]
---

## 합동

한 도형을 옮겨서 다른 도형과 완전히 포갤 수 있을 때 두 도형을 서로 **합동**이라고 합니다. 삼각형 ABC와 DEF가 합동이면 $\triangle ABC \equiv \triangle DEF$로 씁니다. 이때 **대응하는 꼭짓점의 순서**를 맞추어 씁니다(A와 D, B와 E, C와 F가 대응).

합동인 두 도형에서 대응하는 변의 길이와 대응하는 각의 크기는 각각 같습니다.

## 삼각형의 합동 조건

두 삼각형은 다음 중 하나를 만족하면 합동입니다.

1. **SSS 합동**: 대응하는 세 변의 길이가 각각 같을 때
2. **SAS 합동**: 대응하는 두 변의 길이가 각각 같고, 그 **끼인각**의 크기가 같을 때
3. **ASA 합동**: 대응하는 한 변의 길이가 같고, 그 **양 끝 각**의 크기가 각각 같을 때

S는 변(Side), A는 각(Angle)을 뜻합니다.

## 왜 그럴까?

**1단계. 무엇을 보여야 할까?** 삼각형에는 변 3개와 각 3개, 모두 6개의 값이 있습니다. 합동 조건은 이 중 일부만 같으면 나머지도 저절로 같아진다는 뜻입니다. 이를 위해 "주어진 조건으로 그릴 수 있는 삼각형이 **하나뿐**"임을 보이면 됩니다. 하나뿐이라면 조건이 같은 두 삼각형은 같은 삼각형을 다른 곳에 그린 것이므로 포개어집니다.

**2단계. SSS.** $\triangle ABC$의 변 BC를 $\triangle DEF$의 변 EF에 포개어 놓습니다($\overline{BC} = \overline{EF}$). 이때 꼭짓점 A는 B에서 거리가 $\overline{AB}$, C에서 거리가 $\overline{AC}$인 점이므로, B를 중심으로 한 원과 C를 중심으로 한 원의 교점에 있어야 합니다. 두 원은 직선 BC의 위쪽과 아래쪽에 한 점씩, 두 점에서 만납니다. D도 같은 두 원 위에 있으므로 두 교점 중 하나입니다. 같은 쪽이면 A와 D가 겹치고, 반대쪽이면 삼각형을 뒤집어서 겹치게 할 수 있습니다. 따라서 두 삼각형은 합동입니다.

**3단계. SAS.** $\angle B = \angle E$이므로 꼭짓점 B를 E에, 반직선 BC를 반직선 EF에 맞추면 반직선 BA도 반직선 ED와 겹칩니다(같은 쪽에 오도록 필요하면 뒤집습니다). $\overline{BC} = \overline{EF}$이므로 C와 F가 겹치고, $\overline{BA} = \overline{ED}$이므로 A와 D가 겹칩니다. 세 꼭짓점이 모두 겹치므로 합동입니다.

**4단계. ASA.** $\overline{BC} = \overline{EF}$이므로 B와 E, C와 F를 겹칩니다. $\angle B = \angle E$이므로 B에서 나가는 반직선 BA는 반직선 ED와 겹치고, $\angle C = \angle F$이므로 반직선 CA는 반직선 FD와 겹칩니다. 서로 다른 두 직선은 많아야 한 점에서 만나므로 두 반직선의 교점인 A와 D가 겹칩니다. 따라서 합동입니다.

**5단계. 합동 조건이 아닌 것.**

- **세 각만 같을 때(AAA)**: 정삼각형은 세 각이 모두 $60^\circ$이지만 한 변이 1 cm인 것과 2 cm인 것은 크기가 다릅니다.
- **두 변과 끼인각이 아닌 각이 같을 때**: $\angle B = 30^\circ$, $\overline{AB} = 6$ cm, $\overline{AC} = 4$ cm인 삼각형을 그려 보면, A를 중심으로 반지름 4 cm인 원이 $\angle B$의 다른 변과 두 점에서 만납니다. 그래서 모양이 다른 삼각형이 두 개 생길 수 있습니다.

## 예시

**예 1. SSS 활용.** 사각형 ABCD에서 $\overline{AB} = \overline{AD}$, $\overline{CB} = \overline{CD}$입니다. $\triangle ABC$와 $\triangle ADC$에서

- $\overline{AB} = \overline{AD}$, $\overline{CB} = \overline{CD}$ (주어진 조건)
- $\overline{AC}$는 공통

이므로 $\triangle ABC \equiv \triangle ADC$ (SSS 합동)이고, 대응각인 $\angle B$와 $\angle D$의 크기가 같습니다.

**예 2. SAS 활용.** 선분 AB의 수직이등분선 위의 한 점 P에 대하여 $\overline{PA} = \overline{PB}$임을 보입니다. AB의 중점을 M이라고 하면 $\triangle PAM$과 $\triangle PBM$에서

- $\overline{AM} = \overline{BM}$ (M은 중점)
- $\angle PMA = \angle PMB = 90^\circ$
- $\overline{PM}$은 공통

이므로 $\triangle PAM \equiv \triangle PBM$ (SAS 합동)이고, 따라서 $\overline{PA} = \overline{PB}$입니다.

## 자주 하는 실수

- SAS에서 각은 반드시 두 변의 **끼인각**이어야 합니다.
- ASA에서 각은 주어진 변의 **양 끝** 각이어야 합니다. 다만 두 각이 같으면 나머지 한 각도 같으므로($180^\circ$에서 빼면 됨), 한 변과 두 각이 같으면 양 끝 각을 구해 ASA로 바꿀 수 있습니다.
- $\triangle ABC \equiv \triangle DEF$에서 꼭짓점 순서를 대응에 맞게 써야 합니다.
