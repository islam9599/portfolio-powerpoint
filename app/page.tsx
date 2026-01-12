"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Mail, Phone, MapPin, Globe, Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"


type Language = "en" | "ko"

const translations = {
  en: {
    slides: [
      {
        id: 1,
        type: "intro",
        title: "Ergashev Islombek",
        subtitle: "Full-Stack Developer",
        role: "React Native • Web Development • Mobile Apps",
        image: "/profile.png",
      },
      {
        id: 2,
        type: "about",
        title: "Professional Summary",
        content:
          "React Native specialist with 3+ years of experience in mobile and web development. Proficient in Android Studio, Xcode, Next.js, Node.js, TypeScript, JavaScript, MongoDB, React, and modern web technologies. Graduate of Sejong University with a strong foundation in problem-solving and continuous learning. Passionate about delivering high-quality user experiences and staying ahead of technological trends.",
      },
      {
        id: 3,
        type: "skills",
        title: "Technical Skills",
        categories: [
          {
            name: "Frontend",
            skills: ["React", "React Native", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "jQuery", "Tailwind CSS", "Bootstrap", "Material UI", "Android", 'iOS'],
          },
          {
            name: "Backend",
            skills: ["Node.js", "Express.js", "RESTful APIs", "Socket.io", "JWT", "Bcryptjs"],
          },
          {
            name: "Database",
            skills: ["MongoDB", "PostgreSQL", "MySQL",],
          },
          {
            name: "Tools & DevOps",
            skills: ["Git",  "CodePush", "Branch.io", "GA", "Linux", "DNS", "ShellJS", "XCode", "Android Studio"],
          },
        ],
      },
      {
        id: 4,
        type: "experience",
        title: "Digital Nutrition",
        role: "Product Development (SoundThin)",
        period: "2024.05 - Present",
        highlights: [
          "Led SoundThin lifecycle from concept through MVP to production release",
          "Architected navigation structure and global state management strategy",
          "Designed secure API communication models and data flow patterns",
          "Developed cross-platform mobile apps using React Native for iOS & Android",
          "Built robust IAP integration for Apple App Store & Google Play Store",
          "Implemented complex subscription logic: validation, renewal, and access control",
          "Developed secure server-side purchase verification and billing integrity systems",
        ],
      },
      {
        id: 5,
        type: "experience",
        title: "Digital Nutrition",
        role: "Maintenance & Operations",
        period: "2024.05 - Present",
        highlights: [
          "Took full ownership of SoundPill iOS/Android production environments",
          "Monitored post-release issues, crash logs, and analytics for service stability",
          "Deployed rapid hotfixes and emergency patches for critical incidents",
          "Designed OTA update strategy using CodePush and standalone server",
          "Managed deployment channels, staged rollouts, and rollback mechanisms",
          "Proactively managed OS compatibility and platform-specific stability issues",
          "Established update policies to minimize store review risks and ensure compliance",
        ],
      },
      {
        id: 6,
        type: "experience",
        title: "Digital Nutrition",
        role: "Growth, Data & TIPS",
        period: "2024.05 - Present",
        highlights: [
          "Participated in government-funded TIPS program for tech advancement",
          "Collaborated with Toss-style PO workflows for data-driven product iteration",
          "Analyzed user behavior using Google Analytics (GA) for actionable insights",
          "Designed and analyzed A/B tests for UI/UX and feature optimization",
          "Implemented deep linking and marketing attribution using Branch.io",
          "Integrated KakaoTalk sharing with custom templates and dynamic parameters",
          "Integrated 3rd-party APIs for Auth, Content, and Tracking platforms",
        ],
      },
      {
        id: 7,
        type: "experience",
        title: "Digital Nutrition",
        role: "Performance & UI/UX",
        period: "2024.05 - Present",
        highlights: [
          "Optimized rendering performance via memoization and lifecycle management",
          "Enhanced UI/UX with smooth animations using Reanimated and Lottie",
          "Ensured consistency across multiple device resolutions and screen sizes",
          "Refined navigation and interaction structures based on behavior patterns",
          "Implemented global state handling using Zustand for predictable data flow",
          "Structured asynchronous data flows with robust error-handling strategies",
          "Redesigned mobile-to-web landing page transitions for seamless experience",
        ],
      },
      {
        id: 8,
        type: "experience",
        title: "Xonsaroy",
        role: "Frontend & Full-Stack Development",
        period: "2023.01 - 2024.01",
        highlights: [
          "Designed interfaces using Material UI, Bootstrap, and Tailwind CSS",
          "Built responsive layouts optimized for mobile, tablet, and desktop",
          "Integrated REST APIs using Axios for full CRUD operations",
          "Implemented real-time features using Socket.io (notifications, events)",
          "Developed server-side applications using Node.js and Express.js",
          "Built modular routing and middleware architecture for scalable servers",
          "Optimized server performance and ensured high service reliability",
        ],
      },
      {
        id: 9,
        type: "experience",
        title: "Xonsaroy",
        role: "Security, Ops & Automation",
        period: "2023.01 - 2024.01",
        highlights: [
          "Implemented JWT authentication and Bcryptjs password hashing",
          "Built secure login, registration, and token validation systems",
          "Managed file and image uploads using Multer and built upload APIs",
          "Automated server-side tasks and deployment using ShellJS scripting",
          "Configured Linux DNS, firewalls, and port restrictions for production",
          "Managed remote servers via XShell and FileZilla resource transfers",
          "Maintained clean repository practices using GitHub version control",
        ],
      },
      {
        id: 10,
        type: "experience",
        title: "WebBrain Academy",
        role: "Web Development",
        period: "2022.02 - 2022.12",
        highlights: [
          "Developed a production-level responsive fast-food delivery web app",
          "Optimized layouts across mobile, tablet, and desktop dimensions",
          "Improved performance by reducing initial load times and re-renders",
          "Collaborated with UI/UX designers for custom graphics and animations",
          "Refined ordering and checkout flows to improve user engagement",
          "Implemented Socket.io for real-time order status and delivery tracking",
          "Designed event-driven client-server communication for scalability",
        ],
      },
      {
        id: 11,
        type: "education",
        title: "Education",
        degrees: [
          {
            level: "Master's Degree (Tourism)",
            school: "Sejong University Graduate School",
            field: "Tourism Graduate School",
            period: "2019.08 - 2023.08 (Graduated)",
          },
          {
            level: "Bachelor's Degree (Hospitality)",
            school: "Sejong University",
            field: "Hospitality Management",
            period: "2014.08 - 2019.02 (Graduated)",
          },
          {
            level: "Bachelor's Degree (Business)",
            school: "Sejong University",
            field: "Business Administration",
            period: "2014.08 - 2019.02 (Graduated)",
          },
        ],
      },
      {
        id: 12,
        type: "contact",
        title: "Get In Touch",
        contact: {
          email: "eislombek9599@gmail.com",
          phone: "010-2308-8288",
          location: "Seoul, Gwangjin-gu, South Korea",
          portfolio: "https://digitalnutrition.info/",
          app: "https://limh6.app.link/SM6u5mONUTb",
          demo: "https://limh6.app.link/SM6u5mONUTb",
        },
      },
    ],
    contactLabels: {
      email: "Email",
      phone: "Phone",
      location: "Location",
      website: "Website",
      demo: "App Demo",
      portfolio: "Portfolio Links",
    },
    navigation: {
      previous: "Previous",
      next: "Next",
    },
  },
  ko: {
    slides: [
      {
        id: 1,
        type: "intro",
        title: "에르가셰브 이슬롬벡",
        subtitle: "풀스택 개발자",
        role: "React Native • 웹 개발 • 모바일 앱",
        image: "/profile.png",
      },
      {
        id: 2,
        type: "about",
        title: "경력 요약",
        content:
          "모바일 및 웹 개발 분야에서 3년 이상의 경력을 보유한 React Native 전문가입니다. Android Studio, Xcode, Next.js, Node.js, TypeScript, JavaScript, MongoDB, React 및 최신 웹 기술에 능숙합니다. 세종대학교를 졸업했으며 문제 해결 및 지속적인 학습에 대한 강력한 기반을 가지고 있습니다. 항상 고객 요구사항을 충족시키기 위해 최선을 다하며 끊임없이 성장하고자 합니다.",
      },
      {
        id: 3,
        type: "skills",
        title: "기술 스택",
        categories: [
          {
            name: "프론트엔드",
            skills: ["React", "React Native", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Vue.js", "jQuery", "Tailwind CSS", "Bootstrap", "Material UI"],
          },
          {
            name: "백엔드",
            skills: ["Node.js", "Express.js", "RESTful APIs", "Socket.io", "JWT", "MyBatis", "Bcryptjs"],
          },
          {
            name: "데이터베이스",
            skills: ["MongoDB", "PostgreSQL", "MySQL", "MariaDB", "Redis"],
          },
          {
            name: "도구 및 운영",
            skills: ["Git", "Jenkins", "CodePush", "Branch.io", "GA", "Linux", "DNS", "ShellJS"],
          },
        ],
      },
      {
        id: 4,
        type: "experience",
        title: "디지털 뉴트리션",
        role: "제품 개발 (SoundThin)",
        period: "2024.05 - 현재",
        highlights: [
          "SoundThin 앱의 컨셉 기획부터 MVP 개발, 프로덕션 출시까지 전주기 주도",
          "애플리케이션 네비게이션 구조 및 전역 상태 관리 전략 수립",
          "API 통신 모델 및 데이터 흐름 설계를 통한 안정성 확보",
          "React Native 기반 iOS 및 Android 크로스 플랫폼 앱 개발",
          "Apple App Store 및 Google Play Store 인앱 구매(IAP) 연동 구현",
          "복합 구독 로직 설계: 상태 검증, 자동 갱신 및 접근 제어",
          "서버 연동을 통한 결제 검증 로직 구현 및 플랫폼별 예외 케이스 처리",
        ],
      },
      {
        id: 5,
        type: "experience",
        title: "디지털 뉴트리션",
        role: "유지보수 및 운영",
        period: "2024.05 - 현재",
        highlights: [
          "SoundPill iOS/Android 프로덕션 환경 전담 운영 및 관리",
          "사용자 이슈, 크래시 로그 분석을 통한 서비스 가용성 및 품질 유지",
          "긴급 장애 대응을 위한 핫픽스 및 긴급 패치 신속 배포",
          "CodePush 기반 OTA 업데이트 전략 수립 및 독립형 서버 구축/운영",
          "배포 채널 분리 운영, 단계적 배포(Staged Rollout) 및 롤백 도입",
          "플랫폼별 특이 이슈 분석 및 OS 업데이트 호환성 사전 대응",
          "앱 심사 정책을 고려한 업데이트 정책 설계로 리스크 최소화",
        ],
      },
      {
        id: 6,
        type: "experience",
        title: "디지털 뉴트리션",
        role: "성장, 데이터 및 TIPS",
        period: "2024.05 - 현재",
        highlights: [
          "중기부 TIPS 정부 지원 사업 참여 및 기술 문서화, 성과 지표 관리",
          "Toss PO 방식의 가설 수립 및 실험 설계 기반 제품 개선 참여",
          "Google Analytics(GA)를 활용한 사용자 행동 분석 및 인사이트 도출",
          "UI/UX 및 기능 최적화를 위한 A/B 테스트 설계 및 결과 분석",
          "Branch.io 기반 딥링크 구현 및 마케팅 어트리뷰션 분석 지원",
          "카카오톡 커스텀 템플릿 기반 공유 기능 및 동적 파라미터 처리 구현",
          "인증, 결제, 분석 등 다양한 서드파티 API 연동 및 관리",
        ],
      },
      {
        id: 7,
        type: "experience",
        title: "디지털 뉴트리션",
        role: "성능 및 UI/UX",
        period: "2024.05 - 현재",
        highlights: [
          "Memoization 및 라이프사이클 최적화를 통한 렌더링 성능 개선",
          "Reanimated 및 Lottie를 활용한 고도화된 애니메이션 및 인터랙션 구현",
          "다양한 디바이스 해상도 및 OS 버전에 대한 UI 최적화 대응",
          "사용자 행동 패턴 분석 기반 네비게이션 및 인터랙션 구조 개선",
          "Zustand 기반 전역 상태 설계로 예측 가능한 데이터 흐름 관리",
          "명확한 에러 핸들링을 포함한 비동기 데이터 처리 구조 체계화",
          "앱과 웹 랜딩 페이지 간의 일관된 사용자 경험(UX) 전환 설계",
        ],
      },
      {
        id: 8,
        type: "experience",
        title: "혼사로이",
        role: "프론트엔드 및 풀스택 개발",
        period: "2023.01 - 2024.01",
        highlights: [
          "Material UI, Bootstrap, Tailwind CSS를 활용한 인터페이스 구현",
          "모바일, 태블릿, 데스크톱에 최적화된 반응형 레이아웃 설계",
          "Axios를 활용한 RESTful API 연동 및 CRUD 비즈니스 로직 처리",
          "Socket.io를 활용한 실시간 알림 및 사용자 이벤트 시스템 구축",
          "Node.js 및 Express.js 기반의 서버 사이드 애플리케이션 개발",
          "확장성을 고려한 미들웨어 구조 및 라우팅 아키텍처 설계",
          "서버 안정성 확보 및 클라이언트 요청 처리 성능 최적화",
        ],
      },
      {
        id: 9,
        type: "experience",
        title: "혼사로이",
        role: "보안, 운영 및 자동화",
        period: "2023.01 - 2024.01",
        highlights: [
          "JWT 기반 인증 시스템 및 Bcryptjs 비밀번호 암호화 구현",
          "안정적인 로그인/회원가입 프로세스 및 토큰 만료 처리 로직 개발",
          "Multer를 이용한 파일 업로드 API 구현 및 데이터 관리",
          "ShellJS 기반 서버 스크립트 작성을 통한 배포 및 운영 자동화",
          "Linux 서버 DNS 설정, 방화벽 구성 및 보안 포트 제어",
          "XShell 및 FileZilla를 활용한 원격 서버 관리 및 리소스 관리",
          "GitHub 기반 소스 코드 버전 관리 및 팀 협업 전략 적용",
        ],
      },
      {
        id: 10,
        type: "experience",
        title: "웹브레인 아카데미",
        role: "웹 개발",
        period: "2022.02 - 2022.12",
        highlights: [
          "실제 서비스 수준의 반응형 패스트푸드 배달 웹 앱 개발",
          "다양한 화면 크기에 대응하는 유연한 UI 구조 설계 및 구현",
          "초기 로딩 속도 및 인터랙션 반응성 개선을 위한 성능 최적화",
          "디자인 팀과 협업하여 커스텀 그래픽 및 애니메이션 정밀 구현",
          "사용자 주문 흐름 분석을 통한 UX 구조 및 결제 전환율 개선",
          "Socket.io를 활용한 주문 상태 변경 및 실시간 알림 기능 구현",
          "확장 가능한 이벤트 기반 클라이언트-서버 통신 구조 설계",
        ],
      },
      {
        id: 11,
        type: "education",
        title: "학력",
        degrees: [
          {
            level: "석사 (관광학)",
            school: "세종대학교 관광대학원",
            field: "관광대학원",
            period: "2019.08 - 2023.08 (졸업)",
          },
          {
            level: "학사 (호텔경영)",
            school: "세종대학교",
            field: "Hospitality경영학부",
            period: "2014.08 - 2019.02 (졸업)",
          },
          {
            level: "학사 (경영학)",
            school: "세종대학교",
            field: "경영학과",
            period: "2014.08 - 2019.02 (졸업)",
          },
        ],
      },
      {
        id: 12,
        type: "contact",
        title: "연락하기",
        contact: {
          email: "eis**********@gmail.com",
          phone: "010-****-8288",
          location: "서울, 광진구, 대한민국",
          portfolio: "https://digitalnutrition.info/",
          app: "https://limh6.app.link/SM6u5mONUTb",
          demo: "https://mobile-app-development-two.vercel.app/",
        },
      },
    ],
    contactLabels: {
      email: "이메일",
      phone: "전화번호",
      location: "지역",
      website: "웹사이트",
      demo: "앱 데모",
      portfolio: "포트폴리오 링크",
    },
    navigation: {
      previous: "이전",
      next: "다음",
    },
  },
}

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [language, setLanguage] = useState<Language>("en")


  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % translations[language].slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + translations[language].slides.length) % translations[language].slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ko" : "en"))
  }

  const slides = translations[language].slides
  const slide = slides[currentSlide]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col">
      <div className="absolute top-2 right-2 md:top-4 md:right-4 z-10">
        <Button
          onClick={toggleLanguage}
          variant="outline"
          size="sm"
          className="bg-white/90 hover:bg-white backdrop-blur-sm text-xs md:text-sm"
        >
          <Languages className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
          {language === "en" ? "한국어" : "English"}
        </Button>
      </div>

      <div className="flex-1 flex items-center justify-center p-2 md:p-8">
        <Card className="w-full max-w-6xl md:aspect-[16/9] bg-white shadow-2xl relative overflow-hidden h-full md:h-auto">
          <div className="h-full p-4 md:p-12 flex flex-col overflow-y-auto">
            {slide.type === "intro" && (
              <div className="flex-1 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 relative">
                <div className="flex-1 text-center md:text-left z-10">
                  <h1 className="text-3xl md:text-6xl font-bold mb-2 md:mb-4 text-slate-900">{slide.title}</h1>
                  <p className="text-xl md:text-3xl text-purple-600 mb-3 md:mb-6">{slide.subtitle}</p>
                  <p className="text-sm md:text-xl text-slate-600">{slide.role}</p>
                </div>
                <div className="w-32 h-32 md:w-64 md:h-64 rounded-full overflow-hidden border-4 md:border-8 border-purple-500 shadow-2xl flex-shrink-0">
                  <img src={slide.image || "/placeholder.svg"} alt="Islombek" className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            {slide.type === "about" && (
              <div className="flex-1 flex flex-col justify-center relative">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-8 text-slate-900">{slide.title}</h2>
                <p className="text-base md:text-2xl text-slate-700 leading-relaxed">{slide.content}</p>
              </div>
            )}

            {slide.type === "skills" && (
              <div className="flex-1 flex flex-col relative">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-8 text-slate-900">{slide.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 flex-1">
                  {slide.categories?.map((category) => (
                    <div
                      key={category.name}
                      className="bg-gradient-to-br from-purple-50 to-blue-50 p-4 md:p-6 rounded-xl"
                    >
                      <h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 text-purple-700">
                        {category.name}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="text-xs md:text-sm px-2 md:px-3 py-1 bg-white"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {slide.type === "experience" && (
              <div className="flex-1 flex flex-col relative">
                <div className="mb-4 md:mb-6">
                  <h2 className="text-3xl md:text-5xl font-bold text-slate-900">{slide.title}</h2>
                  <p className="text-lg md:text-2xl text-purple-600 mt-2">{slide.role}</p>
                  <p className="text-sm md:text-lg text-slate-500 mt-1">{slide.period}</p>
                </div>
                <div className="flex-1 overflow-auto">
                  <ul className="space-y-2 md:space-y-3">
                    {slide.highlights?.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-2 md:gap-3">
                        <span className="text-purple-600 text-lg md:text-xl mt-1 flex-shrink-0">▹</span>
                        <span className="text-sm md:text-lg text-slate-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {slide.type === "education" && (
              <div className="flex-1 flex flex-col justify-center relative">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-8 text-slate-900">{slide.title}</h2>
                <div className="space-y-4 md:space-y-6">
                  {slide.degrees?.map((degree, index) => (
                    <Card
                      key={index}
                      className="p-4 md:p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500"
                    >
                      <h3 className="text-xl md:text-2xl font-semibold text-slate-900">{degree.level}</h3>
                      <p className="text-lg md:text-xl text-purple-600 mt-2">{degree.school}</p>
                      <p className="text-base md:text-lg text-slate-600 mt-1">{degree.field}</p>
                      <p className="text-xs md:text-sm text-slate-500 mt-2">{degree.period}</p>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {slide.type === "contact" && (
              <div className="flex-1 flex flex-col justify-center items-center text-center relative">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 md:mb-12 text-slate-900">{slide.title}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-3xl w-full">
                  <div className="flex items-center gap-3 md:gap-4 bg-purple-50 p-3 md:p-4 rounded-lg">
                    <Mail className="w-6 h-6 md:w-8 md:h-8 text-purple-600 flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-xs md:text-sm text-slate-500">
                        {translations[language].contactLabels.email}
                      </p>
                      <p className="text-sm md:text-lg font-medium text-slate-900 break-all">
                        {slide.contact?.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4 bg-blue-50 p-3 md:p-4 rounded-lg">
                    <Phone className="w-6 h-6 md:w-8 md:h-8 text-blue-600 flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-xs md:text-sm text-slate-500">
                        {translations[language].contactLabels.phone}
                      </p>
                      <p className="text-sm md:text-lg font-medium text-slate-900">{slide.contact?.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 md:gap-4 bg-green-50 p-3 md:p-4 rounded-lg md:col-span-2">
                    <MapPin className="w-6 h-6 md:w-8 md:h-8 text-green-600 flex-shrink-0" />
                    <div className="text-left">
                      <p className="text-xs md:text-sm text-slate-500">
                        {translations[language].contactLabels.location}
                      </p>
                      <p className="text-sm md:text-lg font-medium text-slate-900">{slide.contact?.location}</p>
                    </div>
                  </div>
                  <div className="md:col-span-2 mt-2 md:mt-4">
                    <p className="text-xs md:text-sm text-slate-500 mb-2">
                      {translations[language].contactLabels.portfolio}
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      <a
                        href={slide.contact?.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-transform hover:scale-105"
                      >
                        <Badge className="bg-purple-600 hover:bg-purple-700 text-xs md:text-sm cursor-pointer border-none">
                          <Globe className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                          {translations[language].contactLabels.website}
                        </Badge>
                      </a>
                      <a
                        href={slide.contact?.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-transform hover:scale-105"
                      >
                        <Badge className="bg-blue-600 hover:bg-blue-700 text-xs md:text-sm cursor-pointer border-none">
                          <Globe className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                          {translations[language].contactLabels.demo}
                        </Badge>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="absolute bottom-2 right-2 md:bottom-6 md:right-6 text-slate-400 text-xs md:text-sm">
              {currentSlide + 1} / {slides.length}
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500 opacity-10 rounded-bl-full" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500 opacity-10 rounded-tr-full" />
        </Card>
      </div>

      <div className="bg-slate-800 p-2 md:p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 md:gap-4">
          <Button
            onClick={prevSlide}
            variant="outline"
            size="sm"
            className="bg-white hover:bg-slate-100 text-xs md:text-sm px-2 md:px-4"
            disabled={currentSlide === 0}
          >
            <ChevronLeft className="w-4 h-4 md:w-5 md:h-5 md:mr-2" />
            <span className="hidden md:inline">{translations[language].navigation.previous}</span>
          </Button>

          <div className="flex gap-1 md:gap-2 overflow-x-auto max-w-[200px] md:max-w-none">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all flex-shrink-0 ${
                  index === currentSlide ? "bg-purple-500 w-4 md:w-8" : "bg-slate-600 hover:bg-slate-500"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <Button
            onClick={nextSlide}
            variant="outline"
            size="sm"
            className="bg-white hover:bg-slate-100 text-xs md:text-sm px-2 md:px-4"
            disabled={currentSlide === slides.length - 1}
          >
            <span className="hidden md:inline">{translations[language].navigation.next}</span>
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5 md:ml-2" />
          </Button>
        </div>
      </div>

      {/* Keyboard Navigation */}
      <div className="hidden">
        <button onClick={prevSlide} />
        <button onClick={nextSlide} />
      </div>
    </div>
  )
}
