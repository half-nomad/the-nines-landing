the nines 랜딩페이지 프로젝트 플랜
📅 목표: 2시간 내 완료 (총 120분)

🎯 프로젝트 개요
목적: the nines 투자 유치를 위한 랜딩페이지 제작
기술 스택: Next.js 15 + Tailwind CSS + Framer Motion + TypeScript
디자인 참고: Linear (https://linear.app)

📋 TODO 리스트
Phase 1: 프로젝트 설정 (20분) ⏰ 0-20분

 Next.js 프로젝트 초기화
 필요한 패키지 설치 (Tailwind, Framer Motion, Lucide Icons)
 기본 폴더 구조 생성
 글로벌 스타일 설정

Phase 2: 레이아웃 & 헤더 (20분) ⏰ 20-40분

 루트 레이아웃 생성
 헤더 컴포넌트 제작 (네비게이션 메뉴)
 푸터 컴포넌트 제작
 반응형 모바일 메뉴

Phase 3: 히어로 섹션 (15분) ⏰ 40-55분

 히어로 섹션 디자인
 메인 타이틀 & 서브타이틀
 CTA 버튼 배치
 배경 그라데이션 효과

Phase 4: 본문 섹션 (40분) ⏰ 55-95분

 시장 기회 섹션 (Market Opportunity)
 비즈니스 모델 섹션 (Business Model)
 제품/서비스 섹션 (Product/Service)
 수익 구조 섹션 (Revenue Streams)
 경쟁 우위 섹션 (Competitive Advantage)
 로드맵 섹션 (Roadmap)

Phase 5: CTA & 마무리 (15분) ⏰ 95-110분

 최종 CTA 섹션 (사업설명회 신청)
 애니메이션 효과 추가
 스크롤 애니메이션

Phase 6: 테스트 & 최적화 (10분) ⏰ 110-120분

 로컬 서버 테스트
 반응형 확인
 애니메이션 점검
 최종 검토


📁 폴더 구조
the-nines-landing/
├── app/
│   ├── layout.tsx          # 루트 레이아웃
│   ├── page.tsx            # 메인 페이지
│   ├── globals.css         # 글로벌 스타일
│   └── fonts/              # 폰트 (Pretendard)
├── components/
│   ├── Header.tsx          # 헤더
│   ├── Footer.tsx          # 푸터
│   ├── Hero.tsx            # 히어로 섹션
│   ├── MarketSection.tsx   # 시장 기회
│   ├── BusinessModel.tsx   # 비즈니스 모델
│   ├── ProductService.tsx  # 제품/서비스
│   ├── RevenueStreams.tsx  # 수익 구조
│   ├── Competitive.tsx     # 경쟁 우위
│   ├── Roadmap.tsx         # 로드맵
│   └── CTASection.tsx      # CTA
├── public/
│   └── images/             # 이미지 자산
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── PROJECT-PLAN.md         # 이 파일

🎨 디자인 가이드 (Linear 스타일)
컬러 팔레트

Primary: Blue (#3B82F6)
Background: Dark Gray (#0F0F0F, #1A1A1A)
Text: White (#FFFFFF), Gray (#A0A0A0)
Accent: Purple (#8B5CF6), Green (#10B981)

타이포그래피

Heading: Pretendard Bold, 48-72px
Body: Pretendard Regular, 16-18px
Small: Pretendard Regular, 14px

애니메이션

Fade In: opacity 0 → 1
Slide Up: translateY(20px) → 0
Duration: 0.6s ease-out
Stagger: 각 요소 0.1s 딜레이


📊 진행 상황

✅ Phase 1 완료 (프로젝트 설정)
✅ Phase 2 완료 (Header, Footer)
✅ Phase 3 완료 (Hero 섹션)
✅ Phase 4 완료 (모든 본문 섹션)
✅ Phase 5 완료 (CTA & 통합)
🔄 Phase 6 진행중 (테스트 & 최적화)

**완료된 컴포넌트:**
✅ components/Header.tsx
✅ components/Hero.tsx
✅ components/Footer.tsx
✅ components/sections/ProblemStatement.tsx
✅ components/sections/MarketSection.tsx
✅ components/sections/SolutionSection.tsx
✅ components/sections/RevenueStreamsSection.tsx
✅ components/sections/RoadmapSection.tsx
✅ components/sections/ValidationSection.tsx
✅ components/sections/InvestmentSection.tsx
✅ components/sections/VisionSection.tsx
✅ components/sections/CTASection.tsx
✅ app/page.tsx 통합 완료

**개발 서버 상태:**
✅ 서버 실행 중: http://localhost:3000
✅ 컴파일 성공

**다음 단계:**
⏳ 브라우저에서 확인
⏳ 애니메이션 효과 추가 (선택사항)
⏳ 반응형 테스트
⏳ 최종 검토

시작 시간: 2025-10-16
현재 시간: 진행중 (거의 완료)
예상 완료: 곧

📝 노트

Linear 스타일: 미니멀, 다크 테마, 그라데이션 사용
애니메이션은 심플하게 (과하지 않게)
모바일 우선 반응형 디자인
한국어 콘텐츠만 사용