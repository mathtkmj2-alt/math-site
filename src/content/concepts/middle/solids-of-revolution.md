---
title: 회전체
level: middle
grade: 중1
category: 입체도형의 성질
summary: 평면도형을 한 직선을 축으로 하여 1회전 시킬 때 생기는 입체도형을 회전체라고 합니다. 직사각형을 돌리면 원기둥, 직각삼각형은 원뿔, 사다리꼴은 원뿔대, 반원은 구가 됩니다.
formula: '\begin{aligned}&\text{직사각형} \to \text{원기둥},\ \text{직각삼각형} \to \text{원뿔} \\ &\text{사다리꼴} \to \text{원뿔대},\ \text{반원} \to \text{구}\end{aligned}'
formulas:
  - name: 직사각형을 1회전
    tex: '\text{직사각형} \to \text{원기둥}'
    note: '한 변을 회전축으로'
  - name: 직각삼각형을 1회전
    tex: '\text{직각삼각형} \to \text{원뿔}'
    note: '직각을 낀 한 변을 회전축으로'
  - name: 사다리꼴을 1회전
    tex: '\text{사다리꼴} \to \text{원뿔대}'
    note: '두 밑각이 직각인 사다리꼴의, 두 직각을 낀 변을 회전축으로'
  - name: 반원을 1회전
    tex: '\text{반원} \to \text{구}'
    note: '지름을 회전축으로'
points:
  - '**회전체**: 평면도형을 한 직선을 축으로 하여 1회전 시킬 때 생기는 입체도형'
  - '**회전축**: 회전시킬 때 축이 되는 직선 (그림의 $l$)'
  - '**모선**: 회전체의 옆면을 만드는 선분'
  - '**원뿔대**: 원뿔을 밑면에 평행한 평면으로 자를 때 생기는 두 입체도형 중에서 원뿔이 아닌 쪽의 회전체'
  - '원뿔대의 **밑면**은 평행한 두 면, **옆면**은 옆으로 둘러싸인 곡면, **높이**는 두 밑면에 수직인 선분의 길이'
  - '구는 옆면을 구별할 수 없고 곡선을 회전시킨 것이므로 **모선이 없음**. 구의 회전축은 무수히 많음'
  - '입체도형의 분류: **다면체**(각기둥, 각뿔, 각뿔대), **회전체**(원기둥, 원뿔, 원뿔대, 구)'
order: 244
figure: |
  size 340 170
  caption 직사각형, 직각삼각형, 사다리꼴, 반원을 직선 l을 축으로 1회전
  point q1 0 0 -
  point q2 1.1 0 -
  point q3 1.1 2.6 -
  point q4 0 2.6 -
  fill q1-q2-q3-q4 2
  point q5 1.1 2.6 -
  point q6 1.086 2.66 -
  point q7 1.046 2.719 -
  point q8 0.98 2.775 -
  point q9 0.89 2.826 -
  point q10 0.778 2.872 -
  point q11 0.647 2.911 -
  point q12 0.499 2.943 -
  point q13 0.34 2.966 -
  point q14 0.172 2.98 -
  point q15 0 2.985 -
  point q16 -0.172 2.98 -
  point q17 -0.34 2.966 -
  point q18 -0.499 2.943 -
  point q19 -0.647 2.911 -
  point q20 -0.778 2.872 -
  point q21 -0.89 2.826 -
  point q22 -0.98 2.775 -
  point q23 -1.046 2.719 -
  point q24 -1.086 2.66 -
  point q25 -1.1 2.6 -
  point q26 -1.086 2.54 -
  point q27 -1.046 2.481 -
  point q28 -0.98 2.425 -
  point q29 -0.89 2.374 -
  point q30 -0.778 2.328 -
  point q31 -0.647 2.289 -
  point q32 -0.499 2.257 -
  point q33 -0.34 2.234 -
  point q34 -0.172 2.22 -
  point q35 0 2.215 -
  point q36 0.172 2.22 -
  point q37 0.34 2.234 -
  point q38 0.499 2.257 -
  point q39 0.647 2.289 -
  point q40 0.778 2.328 -
  point q41 0.89 2.374 -
  point q42 0.98 2.425 -
  point q43 1.046 2.481 -
  point q44 1.086 2.54 -
  point q45 1.1 2.6 -
  seg q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11 q11-q12 q12-q13 q13-q14 q14-q15 q15-q16 q16-q17
  seg q17-q18 q18-q19 q19-q20 q20-q21 q21-q22 q22-q23 q23-q24 q24-q25 q25-q26 q26-q27 q27-q28 q28-q29
  seg q29-q30 q30-q31 q31-q32 q32-q33 q33-q34 q34-q35 q35-q36 q36-q37 q37-q38 q38-q39 q39-q40 q40-q41
  seg q41-q42 q42-q43 q43-q44 q44-q45
  point q46 -1.1 0 -
  point q47 -1.089 -0.055 -
  point q48 -1.055 -0.108 -
  point q49 -1.001 -0.16 -
  point q50 -0.925 -0.208 -
  point q51 -0.831 -0.252 -
  point q52 -0.72 -0.291 -
  point q53 -0.595 -0.324 -
  point q54 -0.457 -0.35 -
  point q55 -0.31 -0.369 -
  point q56 -0.157 -0.381 -
  point q57 0 -0.385 -
  point q58 0.157 -0.381 -
  point q59 0.31 -0.369 -
  point q60 0.457 -0.35 -
  point q61 0.595 -0.324 -
  point q62 0.72 -0.291 -
  point q63 0.831 -0.252 -
  point q64 0.925 -0.208 -
  point q65 1.001 -0.16 -
  point q66 1.055 -0.108 -
  point q67 1.089 -0.055 -
  point q68 1.1 0 -
  seg q46-q47 q47-q48 q48-q49 q49-q50 q50-q51 q51-q52 q52-q53 q53-q54 q54-q55 q55-q56 q56-q57 q57-q58
  seg q58-q59 q59-q60 q60-q61 q61-q62 q62-q63 q63-q64 q64-q65 q65-q66 q66-q67 q67-q68
  point q69 1.1 0 -
  point q70 1.079 0.075 -
  point q71 1.016 0.147 -
  point q72 0.915 0.214 -
  point q73 0.778 0.272 -
  point q74 0.611 0.32 -
  point q75 0.421 0.356 -
  point q76 0.215 0.378 -
  point q77 0 0.385 -
  point q78 -0.215 0.378 -
  point q79 -0.421 0.356 -
  point q80 -0.611 0.32 -
  point q81 -0.778 0.272 -
  point q82 -0.915 0.214 -
  point q83 -1.016 0.147 -
  point q84 -1.079 0.075 -
  point q85 -1.1 0 -
  seg q69-q70 q71-q72 q73-q74 q75-q76 q77-q78 q79-q80 q81-q82 q83-q84
  point q86 -1.1 0 -
  point q87 -1.1 2.6 -
  point q88 1.1 0 -
  point q89 1.1 2.6 -
  seg q86-q87 q88-q89
  point q90 0 -0.5 -
  point l90 0 3.3 n "l"
  dash q90-l90
  point q91 3.4 0 -
  point q92 4.5 0 -
  point q93 3.4 2.6 -
  fill q91-q92-q93 2
  point q94 2.312 0.057 -
  point q95 2.3 0.002 -
  point q96 2.31 -0.053 -
  point q97 2.343 -0.107 -
  point q98 2.398 -0.159 -
  point q99 2.473 -0.207 -
  point q100 2.567 -0.251 -
  point q101 2.678 -0.29 -
  point q102 2.803 -0.323 -
  point q103 2.942 -0.35 -
  point q104 3.089 -0.369 -
  point q105 3.243 -0.381 -
  point q106 3.4 -0.385 -
  point q107 3.557 -0.381 -
  point q108 3.711 -0.369 -
  point q109 3.858 -0.35 -
  point q110 3.997 -0.323 -
  point q111 4.122 -0.29 -
  point q112 4.233 -0.251 -
  point q113 4.327 -0.207 -
  point q114 4.402 -0.159 -
  point q115 4.457 -0.107 -
  point q116 4.49 -0.053 -
  point q117 4.5 0.002 -
  point q118 4.488 0.057 -
  seg q94-q95 q95-q96 q96-q97 q97-q98 q98-q99 q99-q100 q100-q101 q101-q102 q102-q103 q103-q104 q104-q105 q105-q106
  seg q106-q107 q107-q108 q108-q109 q109-q110 q110-q111 q111-q112 q112-q113 q113-q114 q114-q115 q115-q116 q116-q117 q117-q118
  point q119 4.488 0.057 -
  point q120 4.442 0.123 -
  point q121 4.363 0.186 -
  point q122 4.254 0.243 -
  point q123 4.118 0.292 -
  point q124 3.959 0.332 -
  point q125 3.783 0.361 -
  point q126 3.595 0.379 -
  point q127 3.4 0.385 -
  point q128 3.205 0.379 -
  point q129 3.017 0.361 -
  point q130 2.841 0.332 -
  point q131 2.682 0.292 -
  point q132 2.546 0.243 -
  point q133 2.437 0.186 -
  point q134 2.358 0.123 -
  point q135 2.312 0.057 -
  seg q119-q120 q121-q122 q123-q124 q125-q126 q127-q128 q129-q130 q131-q132 q133-q134
  point q136 3.4 2.6 -
  point q137 4.488 0.057 -
  point q138 2.312 0.057 -
  seg q136-q137 q136-q138
  point q139 3.4 -0.5 -
  point l139 3.4 3.3 n "l"
  dash q139-l139
  point q140 6.8 0 -
  point q141 8 0 -
  point q142 7.4 2.6 -
  point q143 6.8 2.6 -
  fill q140-q141-q142-q143 2
  point q144 5.604 0.034 -
  point q145 5.602 -0.026 -
  point q146 5.625 -0.086 -
  point q147 5.673 -0.144 -
  point q148 5.743 -0.199 -
  point q149 5.836 -0.25 -
  point q150 5.948 -0.296 -
  point q151 6.077 -0.335 -
  point q152 6.222 -0.368 -
  point q153 6.378 -0.393 -
  point q154 6.543 -0.41 -
  point q155 6.714 -0.419 -
  point q156 6.886 -0.419 -
  point q157 7.057 -0.41 -
  point q158 7.222 -0.393 -
  point q159 7.378 -0.368 -
  point q160 7.523 -0.335 -
  point q161 7.652 -0.296 -
  point q162 7.764 -0.25 -
  point q163 7.857 -0.199 -
  point q164 7.927 -0.144 -
  point q165 7.975 -0.086 -
  point q166 7.998 -0.026 -
  point q167 7.996 0.034 -
  seg q144-q145 q145-q146 q146-q147 q147-q148 q148-q149 q149-q150 q150-q151 q151-q152 q152-q153 q153-q154 q154-q155 q155-q156
  seg q156-q157 q157-q158 q158-q159 q159-q160 q160-q161 q161-q162 q162-q163 q163-q164 q164-q165 q165-q166 q166-q167
  point q168 7.996 0.034 -
  point q169 7.957 0.111 -
  point q170 7.879 0.184 -
  point q171 7.763 0.251 -
  point q172 7.614 0.309 -
  point q173 7.436 0.356 -
  point q174 7.237 0.391 -
  point q175 7.022 0.413 -
  point q176 6.8 0.42 -
  point q177 6.578 0.413 -
  point q178 6.363 0.391 -
  point q179 6.164 0.356 -
  point q180 5.986 0.309 -
  point q181 5.837 0.251 -
  point q182 5.721 0.184 -
  point q183 5.643 0.111 -
  point q184 5.604 0.034 -
  seg q168-q169 q170-q171 q172-q173 q174-q175 q176-q177 q178-q179 q180-q181 q182-q183
  point q185 7.4 2.6 -
  point q186 7.393 2.633 -
  point q187 7.371 2.665 -
  point q188 7.335 2.695 -
  point q189 7.285 2.723 -
  point q190 7.224 2.748 -
  point q191 7.153 2.77 -
  point q192 7.072 2.787 -
  point q193 6.985 2.8 -
  point q194 6.894 2.807 -
  point q195 6.8 2.81 -
  point q196 6.706 2.807 -
  point q197 6.615 2.8 -
  point q198 6.528 2.787 -
  point q199 6.447 2.77 -
  point q200 6.376 2.748 -
  point q201 6.315 2.723 -
  point q202 6.265 2.695 -
  point q203 6.229 2.665 -
  point q204 6.207 2.633 -
  point q205 6.2 2.6 -
  point q206 6.207 2.567 -
  point q207 6.229 2.535 -
  point q208 6.265 2.505 -
  point q209 6.315 2.477 -
  point q210 6.376 2.452 -
  point q211 6.447 2.43 -
  point q212 6.528 2.413 -
  point q213 6.615 2.4 -
  point q214 6.706 2.393 -
  point q215 6.8 2.39 -
  point q216 6.894 2.393 -
  point q217 6.985 2.4 -
  point q218 7.072 2.413 -
  point q219 7.153 2.43 -
  point q220 7.224 2.452 -
  point q221 7.285 2.477 -
  point q222 7.335 2.505 -
  point q223 7.371 2.535 -
  point q224 7.393 2.567 -
  point q225 7.4 2.6 -
  seg q185-q186 q186-q187 q187-q188 q188-q189 q189-q190 q190-q191 q191-q192 q192-q193 q193-q194 q194-q195 q195-q196 q196-q197
  seg q197-q198 q198-q199 q199-q200 q200-q201 q201-q202 q202-q203 q203-q204 q204-q205 q205-q206 q206-q207 q207-q208 q208-q209
  seg q209-q210 q210-q211 q211-q212 q212-q213 q213-q214 q214-q215 q215-q216 q216-q217 q217-q218 q218-q219 q219-q220 q220-q221
  seg q221-q222 q222-q223 q223-q224 q224-q225
  point q226 7.996 0.034 -
  point q227 7.398 2.617 -
  seg q226-q227
  point q228 5.604 0.034 -
  point q229 6.202 2.617 -
  seg q228-q229
  point q230 6.8 -0.5 -
  point l230 6.8 3.3 n "l"
  dash q230-l230
  point q231 10.2 0 -
  point q232 10.37 0.011 -
  point q233 10.536 0.044 -
  point q234 10.697 0.099 -
  point q235 10.85 0.174 -
  point q236 10.991 0.269 -
  point q237 11.119 0.381 -
  point q238 11.231 0.509 -
  point q239 11.326 0.65 -
  point q240 11.401 0.803 -
  point q241 11.456 0.964 -
  point q242 11.489 1.13 -
  point q243 11.5 1.3 -
  point q244 11.489 1.47 -
  point q245 11.456 1.636 -
  point q246 11.401 1.797 -
  point q247 11.326 1.95 -
  point q248 11.231 2.091 -
  point q249 11.119 2.219 -
  point q250 10.991 2.331 -
  point q251 10.85 2.426 -
  point q252 10.697 2.501 -
  point q253 10.536 2.556 -
  point q254 10.37 2.589 -
  point q255 10.2 2.6 -
  fill q231-q232-q233-q234-q235-q236-q237-q238-q239-q240-q241-q242-q243-q244-q245-q246-q247-q248-q249-q250-q251-q252-q253-q254-q255 2
  point q256 11.5 1.3 -
  point q257 11.493 1.436 -
  point q258 11.472 1.57 -
  point q259 11.436 1.702 -
  point q260 11.388 1.829 -
  point q261 11.326 1.95 -
  point q262 11.252 2.064 -
  point q263 11.166 2.17 -
  point q264 11.07 2.266 -
  point q265 10.964 2.352 -
  point q266 10.85 2.426 -
  point q267 10.729 2.488 -
  point q268 10.602 2.536 -
  point q269 10.47 2.572 -
  point q270 10.336 2.593 -
  point q271 10.2 2.6 -
  point q272 10.064 2.593 -
  point q273 9.93 2.572 -
  point q274 9.798 2.536 -
  point q275 9.671 2.488 -
  point q276 9.55 2.426 -
  point q277 9.436 2.352 -
  point q278 9.33 2.266 -
  point q279 9.234 2.17 -
  point q280 9.148 2.064 -
  point q281 9.074 1.95 -
  point q282 9.012 1.829 -
  point q283 8.964 1.702 -
  point q284 8.928 1.57 -
  point q285 8.907 1.436 -
  point q286 8.9 1.3 -
  point q287 8.907 1.164 -
  point q288 8.928 1.03 -
  point q289 8.964 0.898 -
  point q290 9.012 0.771 -
  point q291 9.074 0.65 -
  point q292 9.148 0.536 -
  point q293 9.234 0.43 -
  point q294 9.33 0.334 -
  point q295 9.436 0.248 -
  point q296 9.55 0.174 -
  point q297 9.671 0.112 -
  point q298 9.798 0.064 -
  point q299 9.93 0.028 -
  point q300 10.064 0.007 -
  point q301 10.2 0 -
  point q302 10.336 0.007 -
  point q303 10.47 0.028 -
  point q304 10.602 0.064 -
  point q305 10.729 0.112 -
  point q306 10.85 0.174 -
  point q307 10.964 0.248 -
  point q308 11.07 0.334 -
  point q309 11.166 0.43 -
  point q310 11.252 0.536 -
  point q311 11.326 0.65 -
  point q312 11.388 0.771 -
  point q313 11.436 0.898 -
  point q314 11.472 1.03 -
  point q315 11.493 1.164 -
  point q316 11.5 1.3 -
  seg q256-q257 q257-q258 q258-q259 q259-q260 q260-q261 q261-q262 q262-q263 q263-q264 q264-q265 q265-q266 q266-q267 q267-q268
  seg q268-q269 q269-q270 q270-q271 q271-q272 q272-q273 q273-q274 q274-q275 q275-q276 q276-q277 q277-q278 q278-q279 q279-q280
  seg q280-q281 q281-q282 q282-q283 q283-q284 q284-q285 q285-q286 q286-q287 q287-q288 q288-q289 q289-q290 q290-q291 q291-q292
  seg q292-q293 q293-q294 q294-q295 q295-q296 q296-q297 q297-q298 q298-q299 q299-q300 q300-q301 q301-q302 q302-q303 q303-q304
  seg q304-q305 q305-q306 q306-q307 q307-q308 q308-q309 q309-q310 q310-q311 q311-q312 q312-q313 q313-q314 q314-q315 q315-q316
  point q317 8.9 1.3 -
  point q318 8.913 1.235 -
  point q319 8.953 1.172 -
  point q320 9.017 1.111 -
  point q321 9.106 1.054 -
  point q322 9.218 1.002 -
  point q323 9.349 0.956 -
  point q324 9.497 0.917 -
  point q325 9.66 0.886 -
  point q326 9.834 0.863 -
  point q327 10.015 0.85 -
  point q328 10.2 0.845 -
  point q329 10.385 0.85 -
  point q330 10.566 0.863 -
  point q331 10.74 0.886 -
  point q332 10.903 0.917 -
  point q333 11.051 0.956 -
  point q334 11.182 1.002 -
  point q335 11.294 1.054 -
  point q336 11.383 1.111 -
  point q337 11.447 1.172 -
  point q338 11.487 1.235 -
  point q339 11.5 1.3 -
  seg q317-q318 q318-q319 q319-q320 q320-q321 q321-q322 q322-q323 q323-q324 q324-q325 q325-q326 q326-q327 q327-q328 q328-q329
  seg q329-q330 q330-q331 q331-q332 q332-q333 q333-q334 q334-q335 q335-q336 q336-q337 q337-q338 q338-q339
  point q340 11.5 1.3 -
  point q341 11.475 1.389 -
  point q342 11.401 1.474 -
  point q343 11.281 1.553 -
  point q344 11.119 1.622 -
  point q345 10.922 1.678 -
  point q346 10.697 1.72 -
  point q347 10.454 1.746 -
  point q348 10.2 1.755 -
  point q349 9.946 1.746 -
  point q350 9.703 1.72 -
  point q351 9.478 1.678 -
  point q352 9.281 1.622 -
  point q353 9.119 1.553 -
  point q354 8.999 1.474 -
  point q355 8.925 1.389 -
  point q356 8.9 1.3 -
  seg q340-q341 q342-q343 q344-q345 q346-q347 q348-q349 q350-q351 q352-q353 q354-q355
  point q357 10.2 -0.5 -
  point l357 10.2 3.3 n "l"
  dash q357-l357
  text 0 -1.25 "원기둥"
  text 3.4 -1.25 "원뿔"
  text 6.8 -1.25 "원뿔대"
  text 10.2 -1.25 "구"
prerequisites: [middle/polyhedra-solids-of-revolution, elementary/cylinder-cone-sphere]
---

## 개념

위 그림에서 색칠한 평면도형을 회전축 $l$을 축으로 한 바퀴 돌리면 그 둘레의 입체도형이 생깁니다. 원기둥, 원뿔, 원뿔대에서 옆면을 그리며 도는 선분(회전축과 마주 보는 변)이 **모선**입니다.

**원뿔대**는 원뿔을 밑면에 평행하게 잘라 낸 아래쪽 부분입니다. 각뿔대처럼 밑면이 2개이고, 두 밑면은 크기가 다른 원입니다.

```figure
size 240 200
caption 원뿔을 밑면에 평행한 평면으로 자르면 아래쪽이 원뿔대
point q1 -1.778 0.099 -
point q2 -1.8 0.009 -
point q3 -1.785 -0.082 -
point q4 -1.733 -0.171 -
point q5 -1.645 -0.256 -
point q6 -1.523 -0.336 -
point q7 -1.369 -0.409 -
point q8 -1.187 -0.473 -
point q9 -0.981 -0.528 -
point q10 -0.754 -0.572 -
point q11 -0.512 -0.604 -
point q12 -0.258 -0.623 -
point q13 0 -0.63 -
point q14 0.258 -0.623 -
point q15 0.512 -0.604 -
point q16 0.754 -0.572 -
point q17 0.981 -0.528 -
point q18 1.187 -0.473 -
point q19 1.369 -0.409 -
point q20 1.523 -0.336 -
point q21 1.645 -0.256 -
point q22 1.733 -0.171 -
point q23 1.785 -0.082 -
point q24 1.8 0.009 -
point q25 1.778 0.099 -
seg q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-q7 q7-q8 q8-q9 q9-q10 q10-q11 q11-q12 q12-q13
seg q13-q14 q14-q15 q15-q16 q16-q17 q17-q18 q18-q19 q19-q20 q20-q21 q21-q22 q22-q23 q23-q24 q24-q25
point q26 1.778 0.099 -
point q27 1.7 0.207 -
point q28 1.57 0.308 -
point q29 1.391 0.4 -
point q30 1.168 0.479 -
point q31 0.91 0.544 -
point q32 0.623 0.591 -
point q33 0.316 0.62 -
point q34 0 0.63 -
point q35 -0.316 0.62 -
point q36 -0.623 0.591 -
point q37 -0.91 0.544 -
point q38 -1.168 0.479 -
point q39 -1.391 0.4 -
point q40 -1.57 0.308 -
point q41 -1.7 0.207 -
point q42 -1.778 0.099 -
seg q26-q27 q28-q29 q30-q31 q32-q33 q34-q35 q36-q37 q38-q39 q40-q41
point q43 0.9 2 -
point q44 0.889 2.049 -
point q45 0.856 2.097 -
point q46 0.802 2.143 -
point q47 0.728 2.185 -
point q48 0.636 2.223 -
point q49 0.529 2.255 -
point q50 0.409 2.281 -
point q51 0.278 2.3 -
point q52 0.141 2.311 -
point q53 0 2.315 -
point q54 -0.141 2.311 -
point q55 -0.278 2.3 -
point q56 -0.409 2.281 -
point q57 -0.529 2.255 -
point q58 -0.636 2.223 -
point q59 -0.728 2.185 -
point q60 -0.802 2.143 -
point q61 -0.856 2.097 -
point q62 -0.889 2.049 -
point q63 -0.9 2 -
point q64 -0.889 1.951 -
point q65 -0.856 1.903 -
point q66 -0.802 1.857 -
point q67 -0.728 1.815 -
point q68 -0.636 1.777 -
point q69 -0.529 1.745 -
point q70 -0.409 1.719 -
point q71 -0.278 1.7 -
point q72 -0.141 1.689 -
point q73 0 1.685 -
point q74 0.141 1.689 -
point q75 0.278 1.7 -
point q76 0.409 1.719 -
point q77 0.529 1.745 -
point q78 0.636 1.777 -
point q79 0.728 1.815 -
point q80 0.802 1.857 -
point q81 0.856 1.903 -
point q82 0.889 1.951 -
point q83 0.9 2 -
seg q43-q44 q44-q45 q45-q46 q46-q47 q47-q48 q48-q49 q49-q50 q50-q51 q51-q52 q52-q53 q53-q54 q54-q55
seg q55-q56 q56-q57 q57-q58 q58-q59 q59-q60 q60-q61 q61-q62 q62-q63 q63-q64 q64-q65 q65-q66 q66-q67
seg q67-q68 q68-q69 q69-q70 q70-q71 q71-q72 q72-q73 q73-q74 q74-q75 q75-q76 q76-q77 q77-q78 q78-q79
seg q79-q80 q80-q81 q81-q82 q82-q83
point q84 1.778 0.099 -
point q85 0.889 2.05 -
seg q84-q85
point q86 -1.778 0.099 -
point q87 -0.889 2.05 -
seg q86-q87
point q88 -1.8 0 -
point q89 -1.773 -0.109 -
point q90 -1.691 -0.215 -
point q91 -1.559 -0.315 -
point q92 -1.379 -0.405 -
point q93 -1.157 -0.483 -
point q94 -0.9 -0.546 -
point q95 -0.616 -0.592 -
point q96 -0.313 -0.62 -
point q97 0 -0.63 -
point q98 0.313 -0.62 -
point q99 0.616 -0.592 -
point q100 0.9 -0.546 -
point q101 1.157 -0.483 -
point q102 1.379 -0.405 -
point q103 1.559 -0.315 -
point q104 1.691 -0.215 -
point q105 1.773 -0.109 -
point q106 1.8 0 -
point q107 0.9 2 -
point q108 0.886 1.945 -
point q109 0.846 1.892 -
point q110 0.779 1.842 -
point q111 0.689 1.798 -
point q112 0.579 1.759 -
point q113 0.45 1.727 -
point q114 0.308 1.704 -
point q115 0.156 1.69 -
point q116 0 1.685 -
point q117 -0.156 1.69 -
point q118 -0.308 1.704 -
point q119 -0.45 1.727 -
point q120 -0.579 1.759 -
point q121 -0.689 1.798 -
point q122 -0.779 1.843 -
point q123 -0.846 1.892 -
point q124 -0.886 1.945 -
point q125 -0.9 2 -
fill q88-q89-q90-q91-q92-q93-q94-q95-q96-q97-q98-q99-q100-q101-q102-q103-q104-q105-q106-q107-q108-q109-q110-q111-q112-q113-q114-q115-q116-q117-q118-q119-q120-q121-q122-q123-q124-q125 1
point q126 0 4 -
point q127 -0.9 2 -
point q128 0.9 2 -
dash q127-q126 q128-q126
point q129 0 0 -
point q130 0 2 -
dash q129-q130
text 0.45 1 "높이"
text 2.4 0 "밑면"
text 1.55 2.2 "밑면"
text -0.8 0.75 "옆면"
```
