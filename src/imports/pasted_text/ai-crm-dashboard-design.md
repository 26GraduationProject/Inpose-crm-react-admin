You are a senior product designer and UI designer.

Create a desktop admin dashboard design based on the visual style of TailAdmin free Tailwind dashboard template.

The product is an AI-powered CRM segmentation admin system.

## Product definition

AI analyzes feed images, job posts, and user behavior data to generate customer/content segments. Operators review those AI-generated segments, edit their names/descriptions/labels, and manage them as future CRM campaign target candidates.

## Main users

- Marketer
- Operator
- Admin
- PM

## Core goal

The main purpose of the UI is to help operators decide whether AI-generated segments are meaningful from a marketing and operational perspective.

Operators should be able to:
- Review AI-generated segments
- Understand why each segment was created
- Check customer/content behavior patterns
- Review representative samples
- Edit segment name, description, and labels
- Approve, hold, deactivate, or request re-analysis
- Save approved segments as future CRM campaign candidates

## Design style

Use a TailAdmin-inspired admin dashboard style.

Visual direction:
- Clean B2B SaaS admin dashboard
- Light background: #F4F7FA
- White cards
- Dark navy sidebar
- Blue primary action color
- Rounded cards and badges
- Dense but readable table layout
- Professional CRM / marketing operations tool
- Use Inter or a similar sans-serif font
- Desktop-first layout, 1440px wide

Suggested colors:
- Background: #F4F7FA
- Surface: #FFFFFF
- Sidebar: #101828
- Sidebar active: #182230
- Text primary: #101828
- Text secondary: #667085
- Border: #E4E7EC
- Primary blue: #465FFF
- Primary soft: #EEF4FF
- Success: #12B76A
- Warning: #F79009
- Danger: #F04438
- Info: #2E90FA
- Purple: #7A5AF8

## Required screens

Create the following screens as separate desktop frames.

---

## 00. Product IA & Screen Map

Create a product overview frame.

Content:
- Title: AI Segment CRM Admin
- Subtitle: TailAdmin 기반 관리자 시스템 디자인 초안
- One-line product description:
  “AI가 피드 이미지, 구인글, 유저 행동 데이터를 분석해 고객/콘텐츠 세그먼트를 생성하고, 운영자가 이를 검토해 향후 CRM 캠페인 타겟으로 관리하는 콘솔.”
- Flow:
  Overview → AI Segments → Segment Detail → Models → Test Lab → Campaign CTA
- MVP decision question:
  “이 세그먼트는 왜 만들어졌고, 마케팅/운영 관점에서 쓸만한가?”
- Key bullets:
  - 핵심 화면은 Segment List와 Segment Detail
  - 고객/피드/구인글/혼합형 세그먼트를 한 시스템에서 관리
  - 운영자 액션: 승인, 보류, 이름·설명·라벨 수정, 재분석 요청, CSV Export
  - 1학기 범위: 캠페인 발송 기능은 Coming Soon CTA 수준

---

## 01. Overview Dashboard

Create a dashboard overview screen.

Layout:
- Left dark sidebar
- Top header with page title, search box, notification icon, user chip
- Main content area with metric cards and overview sections

Sidebar menu:
- Overview
- AI Segments
- Models
- Test Lab
- Campaigns
- Settings

Metric cards:
1. 전체 세그먼트: 42, +12%
2. 검토 필요: 18, +6
3. 승인됨: 16, +4
4. 평균 신뢰도: 86.4%, +2.1

Main sections:
1. Review Queue card
   - 최근 피드 반응 고관여 고객 / Customer / 1,284명 / 91% / 검토 필요
   - 상업 촬영 관심 모델 후보군 / Hybrid / 486명 / 84% / 검토 필요
   - 단기 촬영 구인글 반응 고객군 / Job Post / 731명 / 79% / 보류

2. Segment Type Distribution card
   - Customer 48%
   - Hybrid 26%
   - Feed 16%
   - Job Post 10%

3. Recent Activity card
   - 이미지 임베딩 클러스터 v1.3 실행 완료 · 342개 피드 재분류
   - 운영자 김PM이 “감성 인물사진 선호 피드 클러스터” 승인
   - 행동 기반 세그먼트 v2.1에서 신규 고객군 5개 생성
   - 상업 촬영 후보군 세그먼트 재분석 요청

---

## 02. AI Segment List

This is the most important screen.

Purpose:
Operators scan AI-generated segments and decide which ones need review.

Layout:
- Sidebar
- Top header
- Filter bar
- Large table

Filter bar:
- Type: All
- Status: Review Needed
- Model: All
- CSV Export button
- 재분석 요청 button

Table columns:
- 세그먼트
- 유형
- 규모
- 주요 특징
- 예상 반응
- 신뢰도
- 상태
- 액션

Rows:

1.
세그먼트: 최근 피드 반응 고관여 고객
생성: 2026.05.12
유형: Customer
규모: 1,284명
주요 특징: 피드 조회 많음 · 좋아요 빈도 높음
예상 반응: 32%
신뢰도: 91%
상태: 검토 필요
액션: 상세

2.
세그먼트: 상업 촬영 관심 모델 후보군
생성: 2026.05.11
유형: Hybrid
규모: 486명
주요 특징: 구인글 조회 많음 · 프로필 완료
예상 반응: 27%
신뢰도: 84%
상태: 검토 필요
액션: 상세

3.
세그먼트: 감성 인물사진 선호 피드 클러스터
생성: 2026.05.10
유형: Feed
규모: 342개
주요 특징: 자연광 · 인물 중심 · 따뜻한 톤
예상 반응: -
신뢰도: 88%
상태: 승인됨
액션: 상세

4.
세그먼트: 단기 촬영 구인글 반응 고객군
생성: 2026.05.09
유형: Job Post
규모: 128개
주요 특징: 단기 일정 · 수도권 · 빠른 지원
예상 반응: 24%
신뢰도: 79%
상태: 보류
액션: 상세

5.
세그먼트: 프로필 미완료 이탈 위험 고객
생성: 2026.05.08
유형: Customer
규모: 936명
주요 특징: 가입 후 7일 · 프로필 미완성
예상 반응: 18%
신뢰도: 82%
상태: 검토 필요
액션: 상세

6.
세그먼트: 야외 스냅 관심 고객군
생성: 2026.05.07
유형: Hybrid
규모: 642명
주요 특징: 야외 피드 좋아요 · 지원 미전환
예상 반응: 29%
신뢰도: 87%
상태: 승인됨
액션: 상세

Use colored badges for segment type and review status.

---

## 03. Segment Detail - Review

This is the core MVP screen.

Purpose:
Operators inspect one AI-generated segment and decide whether it is meaningful.

Segment:
최근 피드 반응 고관여 고객

Top hero area:
- Segment name
- Type badge: Customer Segment
- Status badge: 검토 필요
- Metadata:
  생성 모델: behavior-seg-v2.1
  생성 시점: 2026.05.12
  신뢰도: 91%
- Action buttons:
  승인
  보류
  재분석

Main cards:

1. AI Summary card
Title: AI Summary
Body:
“최근 14일간 피드 조회와 좋아요 빈도가 높고, 자연광·인물 중심 피드에 강하게 반응한 고객군입니다. 구인글 지원 전환은 아직 낮아 리마인드 또는 혜택성 캠페인 후보로 적합합니다.”

Tags:
- 피드 고관여
- 최근 활동성 높음
- 지원 전환 낮음

2. Metric cards
- 고객 수: 1,284명 / 18.2%
- 예상 반응률: 32% / 상위 12%
- 이탈 위험도: 낮음 / -8%
- 모델 신뢰도: 91% / v2.1

3. Behavior Pattern card
Show horizontal bar indicators:
- 피드 조회 빈도: 일 평균 8.4회
- 좋아요 전환: 조회 대비 14.8%
- 구인글 조회: 주 3.1회
- 지원 전환: 조회 대비 2.4%

4. Related Samples card
Show 6 feed thumbnail placeholders.
Each thumbnail should have simple metadata:
- Feed 1 / 자연광 · 인물
- Feed 2 / 야외 · 따뜻한 톤
- Feed 3 / 자연광 · 인물
- Feed 4 / 야외 · 따뜻한 톤
- Feed 5 / 자연광 · 인물
- Feed 6 / 야외 · 따뜻한 톤

5. Operator Review bottom bar
Actions:
- 이름 수정
- 설명 수정
- 라벨 수정
- CSV Export
- 캠페인에 활용하기

The primary CTA should be “캠페인에 활용하기”.

---

## 04. Model Management

Purpose:
Show which models generated which segments.

Keep it simple. This is an operator-facing model management screen, not a full MLOps screen.

Table columns:
- 모델명
- 유형
- 버전
- 최근 실행
- 생성 세그먼트
- 평균 신뢰도
- 상태

Rows:
1. behavior-seg / 행동 기반 / v2.1 / 2026.05.12 / 18개 / 86% / Active
2. image-cluster / 이미지 임베딩 / v1.3 / 2026.05.11 / 9개 / 88% / Active
3. job-text-classifier / 구인글 텍스트 / v1.8 / 2026.05.10 / 7개 / 82% / Active
4. hybrid-recommender / 혼합 모델 / v0.9 / 2026.05.08 / 8개 / 79% / Review
5. profile-risk / 이탈 위험 / v1.2 / 2026.05.07 / 5개 / 84% / Deprecated

Add a note:
“운영자용 모델 관리는 MLOps 지표보다 ‘어떤 모델이 어떤 세그먼트를 만들었는지’ 확인하는 보조 화면으로 제한합니다.”

---

## 05. Test Lab

Purpose:
Operators test whether a specific customer, feed, or job post matches expected segments.

Layout:
- Test input card
- Classification result card
- Sample context card
- Operator feedback card

Test Input:
Tabs:
- Customer ID
- Feed ID
- Job Post ID

Input:
user_48291

Buttons:
- AI 분류 테스트 실행
- 초기화

Classification Result:
Matched segment:
최근 피드 반응 고관여 고객

Badges:
- 매칭 신뢰도 91%
- Customer Segment

Reason:
“근거: 최근 14일간 피드 조회 118회, 좋아요 19회, 자연광 인물 피드 선호도가 전체 평균보다 높음.”

Sample Context:
- 프로필 등록: 완료
- 최근 접속: 1일 전
- 피드 조회: 118회 / 14일
- 좋아요: 19회 / 14일
- 구인글 조회: 8회 / 14일
- 지원 완료: 0회

Operator Feedback:
Text:
“AI 분류 결과가 운영자가 기대한 기준과 맞는지 샘플 단위로 기록합니다.”

Buttons:
- 적절함
- 애매함
- 부적절함

Memo:
“피드 반응은 강하지만 구인글 지원 전환이 낮아 캠페인 문구는 행동 유도형이 적합해 보임.”

CTA:
피드백 저장

---

## 06. Campaign Coming Soon & Settings

Purpose:
Show that campaign operation is future scope.

Campaign section:
Title:
Campaign Operations

Body:
“2학기 범위에서 푸시 발송, CTR 추적, 성과 모니터링, 자동 최적화를 검토합니다. 1학기 MVP에서는 승인된 세그먼트를 캠페인 타겟 후보로 저장하고 상세 화면에서 CTA만 제공합니다.”

Buttons:
- 승인된 세그먼트 보기
- 세그먼트 상세로 이동

Settings preview:
- Data Sources
- Event Schema
- Segment Labels
- User Permission

Design token preview:
- Primary #465FFF
- Success #12B76A
- Warning #F79009
- Danger #F04438
- Info #2E90FA
- Sidebar #101828

## Important constraints

- Do not make this look like a generic analytics dashboard only.
- The main user task is review and decision-making.
- Segment List and Segment Detail must look like the primary MVP flow.
- Campaign functionality should look intentionally future-scoped, not fully implemented.
- Use Korean labels in the UI.
- Keep the UI realistic for a university project MVP but polished enough for a product presentation.