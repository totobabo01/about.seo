/**
 * 개인 정보 · 소개 · 강점 · 경험 데이터 (한/영)
 * 출처: 장현서_이포넷_입사지원서_프로젝트수행내역.pdf
 * 전화번호와 이력서 PDF는 의도적으로 포함하지 않습니다.
 */
window.PROFILE = {
  name: { ko: "장현서", en: "Hyeonseo Jang" },
  /** 히어로 대형 마키 문구 */
  marquee: "Hyeonseo Jang — Hyeonseo Jang — ",
  email: "totobabo01@gmail.com",
  github: "https://github.com/totobabo01",
  source: "https://github.com/totobabo01/about.seo",
  photo: "assets/profile.jpg",

  hero: {
    eyebrow: "Backend Developer · Java / Spring Boot",
    title: {
      ko: ["문제의 원인을 끝까지 추적하는", "백엔드 개발자, 장현서입니다."],
      en: ["A backend developer", "who traces every problem to its root cause."],
    },
    description: {
      ko: "Java와 Spring Boot를 기반으로 데이터의 정확성과 서비스 안정성을 중요하게 생각합니다. 요청이 들어와 처리되고 응답이 나가기까지의 전체 흐름을 먼저 확인하는 습관으로 문제를 해결합니다.",
      en: "I'm Hyeonseo Jang. I build with Java and Spring Boot, and I care most about data accuracy and service stability. When something breaks, I first follow the whole flow — from the moment a request arrives to the moment its response leaves.",
    },
  },

  facts: [
    { label: "Main", value: "Java · Spring Boot" },
    { label: "Education", value: { ko: "한남대학교 컴퓨터공학과 졸업", en: "B.S. Computer Engineering, Hannam Univ." } },
    { label: "Training", value: { ko: "코드잇 스프린트 13기 백엔드", en: "Codeit Sprint 13th · Backend" } },
    { label: "Internship", value: { ko: "(주)유미테크 IPP 인턴십", en: "IPP Internship · Yumitech" } },
  ],

  about: {
    intro: [
      {
        ko: "안녕하세요. 배운 것을 직접 구현하며 성장하는 백엔드 개발자 장현서입니다. 한남대학교 컴퓨터공학과를 졸업하고, 일학습병행 IPP 인턴십과 코드잇 스프린트 백엔드 과정을 거치며 Java와 Spring Boot 기반의 서비스를 직접 만들어 왔습니다.",
        en: "Hi, I'm Hyeonseo Jang — a backend developer who grows by building what I learn. I graduated in Computer Engineering from Hannam University, and through the IPP work-study internship and the Codeit Sprint backend program I have built services hands-on with Java and Spring Boot.",
      },
      {
        ko: "문제가 생겼을 때 눈에 보이는 코드 한 줄보다, 요청이 들어와 처리되고 응답이 나가기까지의 전체 흐름을 먼저 확인합니다.",
        en: "When a problem occurs, I look at the entire flow — how a request comes in, gets processed, and leaves as a response — before fixating on a single line of code.",
      },
    ],
    strengths: [
      {
        icon: "search",
        title: { ko: "문제의 원인을 끝까지 추적하는 분석력", en: "Persistence in tracing root causes" },
        description: {
          ko: "회원가입 로직만 보는 대신 요청 처리 과정 전체를 분석해, 비로그인 접근 제한과 요청 위조 방지 검사가 정상 요청을 차단하던 원인을 찾아냈습니다.",
          en: "Instead of inspecting only the sign-up logic, I analyzed the whole request pipeline and found that anonymous-access restrictions and CSRF protection were blocking valid requests.",
        },
        evidence: { ko: "Otboo · 회원가입 요청 차단 문제", en: "Otboo · Blocked sign-up requests" },
      },
      {
        icon: "graph",
        title: { ko: "데이터 간 관계와 영향 범위를 고려하는 설계", en: "Design that respects data relationships" },
        description: {
          ko: "사용자 탈퇴 시 댓글·좋아요·조회 기록·알림의 참조 관계를 분석해 삭제 순서를 설계하고, 사전 중복 확인과 DB 고유 제약조건을 함께 적용했습니다.",
          en: "I mapped how comments, likes, view history and notifications reference a user to design a safe deletion order, and paired pre-checks with a database unique constraint.",
        },
        evidence: {
          ko: "MoNew · 탈퇴 데이터 정리 / Otboo · 이메일 중복 방지",
          en: "MoNew · Withdrawal cleanup / Otboo · Duplicate emails",
        },
      },
      {
        icon: "check",
        title: { ko: "API 응답뿐 아니라 실제 결과까지 검증하는 습관", en: "Verifying real results, not just responses" },
        description: {
          ko: "다운로드는 성공했지만 106바이트였던 CSV 파일, 로컬과 달리 배포 환경에서 0건을 반환한 성과 랭킹까지 실제 데이터를 비교해 수정했습니다.",
          en: "I compared actual data to fix a CSV that downloaded “successfully” at only 106 bytes, and a ranking that returned 0 rows in production while working locally.",
        },
        evidence: {
          ko: "Findex · CSV 데이터 누락 / 배포 환경 데이터 불일치",
          en: "Findex · Missing CSV data / Deployment data mismatch",
        },
      },
    ],
  },

  experience: [
    {
      period: "2026.04.30 ~ 2026.11.30",
      organization: { ko: "코드잇 스프린트 13기", en: "Codeit Sprint 13th" },
      title: { ko: "백엔드 개발자 과정", en: "Backend Developer Program" },
      type: "Education",
      points: [
        {
          ko: "7개월간 Java·Spring Boot 기반 백엔드 개발자 과정 교육 이수",
          en: "Completed a 7-month backend developer program built on Java and Spring Boot",
        },
        {
          ko: "금융 지표 관리(Findex), 뉴스 통합 플랫폼(MoNew), 의류 관리 서비스(Otboo) 등 단계별 백엔드 팀 프로젝트 수행",
          en: "Delivered staged backend team projects: Findex (financial indices), MoNew (news aggregation) and Otboo (clothing management)",
        },
        {
          ko: "Spring Data JPA·PostgreSQL을 활용한 관계형 데이터 관리, Spring Security·JWT 기반 인증·인가, Docker를 이용한 실행 환경 구성",
          en: "Managed relational data with Spring Data JPA and PostgreSQL, implemented auth with Spring Security and JWT, and set up runtime environments with Docker",
        },
      ],
      links: [
        { label: "Findex", href: "project.html?id=findex" },
        { label: "MoNew", href: "project.html?id=monew" },
        { label: "Otboo", href: "project.html?id=otboo" },
      ],
    },
    {
      period: "2025.08.01 ~ 2026.02.27",
      organization: { ko: "(주)유미테크", en: "Yumitech Co., Ltd." },
      title: { ko: "IPP 일학습병행 인턴십 · 약 7개월", en: "IPP Work-Study Internship · ~7 months" },
      type: "Internship",
      points: [
        {
          ko: "재학 중 일학습병행 IPP 사업을 통해 대전광역시 (주)유미테크에서 인턴십 진행",
          en: "Interned at Yumitech in Daejeon through the IPP work-study program while still enrolled",
        },
        {
          ko: "버스 관련 외부 API를 연동해 운행 중인 버스의 현재 위치를 지도 마커로 표시하고 예상 도착 시간 정보 제공",
          en: "Integrated external bus APIs to show running buses as live map markers with estimated arrival times",
        },
        {
          ko: "버스·트램·도보 경로를 연계해 교통수단별 이동 거리와 예상 소요 시간을 계산하고, 버스 단독·트램 단독·환승 경로의 총 이동 시간 비교 기능 구현",
          en: "Combined bus, tram and walking routes to calculate distance and travel time per mode, and built a comparison of bus-only, tram-only and transfer routes",
        },
      ],
      links: [],
    },
  ],
};
