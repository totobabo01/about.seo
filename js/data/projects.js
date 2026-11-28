/**
 * 프로젝트 데이터 (한/영)
 * 출처: 장현서_이포넷_입사지원서_프로젝트수행내역.pdf
 *
 * github : 프로젝트 저장소 주소 (비어 있으면 GitHub 프로필로 연결)
 * image  : 대표 이미지 (Unsplash License — 무료, 출처 표기 불필요)
 *          findex https://unsplash.com/photos/VM_6EtTAfDQ
 *          monew  https://unsplash.com/photos/1RVduxIDdY4
 *          otboo  https://unsplash.com/photos/Yy4sN6QzboU
 * cases  : 문제 → 원인 → 해결 → 결과
 */
window.PROJECTS = [
  {
    id: "findex",
    name: "Findex",
    image: "assets/projects/findex.jpg",
    level: { ko: "초급 팀 프로젝트", en: "Beginner Team Project" },
    service: { ko: "금융 지표 관리 시스템", en: "Financial Index Management" },
    summary: {
      ko: "금융 지수 데이터의 조회 및 분석 기능을 제공하는 금융 지표 관리 시스템",
      en: "A financial index management system that provides index data lookup and analytics",
    },
    highlight: { ko: "이동평균선 데이터 누락 해결", en: "Fixed missing moving-average data" },
    period: "2026.07.09 ~ 2026.07.20",
    team: 6,
    role: {
      ko: "금융 지수 데이터 조회 및 분석 기능을 제공하는 백엔드 API 개발",
      en: "Built backend APIs for financial index data lookup and analytics",
    },
    stack: ["Java 17", "Spring Boot 4.1.0", "Spring Data JPA", "PostgreSQL", "Gradle", "Swagger", "GitHub"],
    features: [
      { ko: "금융 지수 차트 조회 API 및 이동평균선 계산", en: "Index chart API with moving-average calculation" },
      { ko: "금융 지수 데이터 CSV Export API", en: "Index data CSV export API" },
      { ko: "금융 지수 성과 랭킹 조회 API", en: "Index performance ranking API" },
      { ko: "관심 지수 성과 조회 API", en: "Favorite index performance API" },
    ],
    github: "https://github.com/totobabo01/sb13-findex-team02",
    cases: [
      {
        title: {
          ko: "금융 지수 차트 조회 및 이동평균선 데이터 누락 해결",
          en: "Fixing missing moving-average data in index charts",
        },
        context: {
          ko: "금융 지수의 가격 추세를 확인하기 위해 최근 5개 거래일과 20개 거래일의 종가를 각각 합산한 뒤 해당 거래일 수로 나누는 방식으로 이동평균선을 계산했습니다.",
          en: "To show price trends, I calculated moving averages by summing the closing prices of the last 5 and 20 trading days and dividing by the number of days.",
        },
        problem: {
          ko: "차트 조회 과정에서 종가와 5일 이동평균선은 정상적으로 반환되었지만, 20일 이동평균선이 비어 있는 문제가 발생했습니다.",
          en: "The chart returned closing prices and the 5-day moving average correctly, but the 20-day moving average came back empty.",
        },
        cause: {
          ko: "차트에 표시할 기간만 조회하면 20일 평균 계산에 필요한 이전 거래일 데이터가 부족할 수 있다는 점을 확인했습니다.",
          en: "Querying only the chart's display period could leave too few prior trading days to compute a 20-day average.",
        },
        solution: {
          ko: "차트 표시 기간과 이동평균선 계산 범위를 분리하고, 이전 거래일 데이터를 추가로 확보하도록 조회 조건을 개선했습니다.",
          en: "I separated the display period from the calculation range and changed the query to fetch the additional prior trading days.",
        },
        result: {
          before: { ko: "종가·5일 이동평균선 조회 가능 / 20일 이동평균선 데이터 누락", en: "Close and 5-day MA available / 20-day MA missing" },
          after: {
            ko: "필요한 거래일 데이터를 확보해 5일·20일 이동평균선을 함께 계산하고 차트에 제공",
            en: "Both 5-day and 20-day MAs are calculated from the required trading days and shown on the chart",
          },
        },
      },
      {
        title: {
          ko: "금융 지수 성과 랭킹 조회 및 배포 환경 데이터 불일치 해결",
          en: "Performance ranking: resolving a local vs. production data mismatch",
        },
        context: {
          ko: "지수별 현재 가격과 비교 기간의 이전 가격을 이용해 가격 변동률을 계산하고, 이를 기준으로 금융 지수의 성과를 비교하는 기능을 개발했습니다.",
          en: "I built a feature that calculates each index's change rate from its current price and its price at the start of the comparison period, then ranks performance.",
        },
        formula: {
          ko: "수익률 = (현재 가격 − 이전 가격) ÷ 이전 가격 × 100",
          en: "Return = (current price − previous price) ÷ previous price × 100",
        },
        problem: {
          ko: "로컬 환경에서는 성과 랭킹 데이터가 정상적으로 조회되었지만, AWS 배포 환경에서는 동일한 요청에 빈 결과가 반환되었습니다.",
          en: "The ranking worked locally, but the same request returned an empty result on AWS.",
        },
        cause: {
          ko: "조회 조건과 데이터베이스 저장 상태를 비교하여 로컬과 배포 환경의 금융 지수 데이터 구성에 차이가 있다는 점을 확인했습니다.",
          en: "Comparing query conditions with what was stored showed that the index data differed between the local and deployed environments.",
        },
        solution: {
          ko: "배포 환경의 데이터와 조회 조건 차이를 정리하여 성과 랭킹이 정상적으로 반환되도록 수정했습니다.",
          en: "I reconciled the data and query-condition differences in the deployed environment so the ranking returned correctly.",
        },
        result: {
          before: { ko: "로컬에서는 지수별 수익률 정상 조회 / AWS에서는 조회 결과 0건", en: "Returns calculated locally / 0 results on AWS" },
          after: {
            ko: "배포 환경에서도 성과 랭킹 정상 반환 — 테스트 결과 성장 기술지수 +10%, 바이오 지수 −2% 수익률 확인",
            en: "Ranking returned in production — verified +10% for a growth-tech index and −2% for a bio index",
          },
        },
      },
      {
        title: { ko: "금융 지수 CSV 다운로드 및 데이터 누락 해결", en: "Fixing missing data in CSV downloads" },
        context: {
          ko: "사용자가 선택한 금융 지수, 조회 시작일·종료일, 정렬 조건에 따라 필요한 데이터를 추출해 CSV 파일로 제공하는 기능을 개발했습니다.",
          en: "I built a feature that extracts data by selected index, start/end date and sort order, and delivers it as a CSV file.",
        },
        problem: {
          ko: "다운로드 요청이 성공했음에도 생성된 파일 크기가 106바이트로, 실제 금융 데이터가 포함되었는지 의심되었습니다.",
          en: "The download succeeded, but the file was only 106 bytes — the actual financial data looked missing.",
        },
        cause: {
          ko: "파일 생성과 데이터베이스 조회 과정을 분리해, 조회 조건에 해당하는 데이터가 존재하는지와 생성된 CSV에 데이터 행이 포함되었는지를 비교했습니다.",
          en: "I split file generation from the database query and compared whether matching data existed with whether the CSV actually contained rows.",
        },
        solution: {
          ko: "조회 조건을 점검하고 실제 금융 데이터가 파일에 포함되도록 다운로드 과정을 수정했습니다.",
          en: "I reviewed the query conditions and fixed the download process so the real data was written to the file.",
        },
        result: {
          before: { ko: "다운로드 성공 응답 반환 / 106바이트 파일 생성 및 데이터 누락 의심", en: "Success response / 106-byte file, data likely missing" },
          after: {
            ko: "조회 조건에 해당하는 금융 데이터가 포함된 CSV 파일 생성 및 다운로드 동작 확인",
            en: "Verified that a CSV containing the matching data is generated and downloaded",
          },
        },
      },
    ],
  },

  {
    id: "monew",
    name: "MoNew",
    image: "assets/projects/monew.jpg",
    level: { ko: "중급 팀 프로젝트", en: "Intermediate Team Project" },
    service: { ko: "뉴스 통합 플랫폼", en: "News Aggregation Platform" },
    summary: { ko: "관심사 기반 뉴스 통합 플랫폼", en: "An interest-based news aggregation platform" },
    highlight: { ko: "사용자 탈퇴 및 연관 데이터 삭제 처리", en: "User withdrawal & related-data deletion" },
    period: "2026.08.12 ~ 2026.09.04",
    team: 6,
    role: {
      ko: "사용자(User) 도메인 및 인증(Auth) 기능을 제공하는 백엔드 API 개발",
      en: "Built backend APIs for the User domain and authentication (Auth)",
    },
    stack: ["Java 17", "Spring Boot", "Spring Data JPA", "PostgreSQL", "BCrypt", "JUnit 5", "Mockito", "Gradle", "GitHub"],
    features: [
      { ko: "사용자 회원가입 및 로그인 API", en: "User sign-up and login API" },
      { ko: "사용자 정보 수정 및 접근 권한 검증", en: "Profile updates with access checks" },
      { ko: "사용자 논리 삭제 및 물리 삭제", en: "Soft and hard deletion of users" },
      { ko: "사용자 삭제 배치 처리 및 테스트 코드 작성", en: "Batch user deletion and test code" },
    ],
    github: "https://github.com/sb13-part3-team03/sb13-monew-team03",
    cases: [
      {
        title: { ko: "사용자 탈퇴 시 연관 데이터 삭제 문제 해결", en: "Deleting related data when a user withdraws" },
        problem: {
          ko: "사용자 계정을 삭제할 때, 사용자 정보만 먼저 삭제하면 데이터베이스의 외래 키 제약조건으로 인해 삭제가 실패할 수 있는 문제를 확인했습니다.",
          en: "Deleting the user record first could fail because of foreign-key constraints in the database.",
        },
        cause: {
          ko: "해당 사용자가 작성한 댓글과 좋아요, 기사 조회 기록, 알림 등이 사용자 정보를 참조하고 있었습니다.",
          en: "The user's comments, likes, article view history and notifications all referenced the user record.",
        },
        solution: {
          ko: "탈퇴 요청 시 계정을 즉시 삭제하지 않고 탈퇴 시점을 기록해 접근을 제한하고, 실제 데이터 삭제는 별도 과정으로 분리했습니다. 참조 관계를 분석해 정해진 순서로 정리하도록 삭제 로직을 구성했습니다.",
          en: "On withdrawal I recorded the time and restricted access instead of deleting immediately, moving actual deletion into a separate process. After mapping the references, I ordered the deletion logic as follows.",
        },
        flow: [
          { ko: "댓글 좋아요", en: "Comment likes" },
          { ko: "댓글", en: "Comments" },
          { ko: "기사 조회 기록", en: "Article views" },
          { ko: "알림", en: "Notifications" },
          { ko: "사용자 계정", en: "User account" },
        ],
        result: {
          after: {
            ko: "다른 데이터가 참조하고 있는 사용자 정보를 먼저 삭제하는 상황을 방지하고, 참조 관계를 고려해 사용자 계정이 삭제되도록 개선",
            en: "A user still referenced by other data is never deleted first — accounts are removed with every reference accounted for",
          },
        },
      },
      {
        title: { ko: "사용자 삭제 배치 처리 및 테스트 오류 해결", en: "Batch user deletion and fixing failing tests" },
        context: {
          ko: "회원 탈퇴 직후 계정을 삭제하지 않고, 탈퇴 후 24시간이 지난 사용자를 대상으로 실제 삭제를 수행하도록 처리해 탈퇴 처리와 데이터 정리 시점을 분리했습니다. 삭제 대상 사용자의 연관 데이터를 먼저 정리한 뒤 계정을 삭제합니다.",
          en: "Rather than deleting at withdrawal, a batch removes users 24 hours after they withdraw, separating withdrawal from data cleanup. Related data is cleaned up before the account itself.",
        },
        problem: {
          ko: "사용자 정보 변경 시 다른 기능에 변경 사실을 전달하는 기능이 추가된 이후, 기존 단위 테스트에서 오류가 발생했습니다.",
          en: "After a feature was added to notify other parts of the system about user changes, existing unit tests began to fail.",
        },
        cause: {
          ko: "새로 추가된 기능에 필요한 객체가 기존 단위 테스트 환경에 준비되지 않았습니다.",
          en: "The objects the new feature needed were not set up in the existing unit-test environment.",
        },
        solution: {
          ko: "새롭게 추가된 기능을 테스트 환경에도 반영하고, 사용자 정보 변경 및 삭제 시 관련 동작이 정상적으로 호출되는지 검증하도록 테스트를 수정했습니다.",
          en: "I reflected the new feature in the test setup and updated the tests to verify the related actions are invoked on user update and deletion.",
        },
        result: {
          after: {
            ko: "테스트 오류 해결 및 사용자 정보 변경·삭제 시 연관 동작 호출 검증",
            en: "Tests pass again and related actions on update/deletion are verified",
          },
        },
      },
      {
        title: { ko: "탈퇴한 사용자의 재로그인 방지", en: "Blocking withdrawn users from logging back in" },
        context: {
          ko: "회원가입 시 동일 이메일의 중복 여부를 확인해 별도의 오류를 반환하고, 비밀번호는 암호화해 저장한 뒤 로그인 시 암호화된 저장값과 비교해 인증하도록 구현했습니다.",
          en: "Sign-up rejects duplicate emails with a dedicated error, and passwords are stored encrypted and compared against the stored hash at login.",
        },
        problem: {
          ko: "회원 탈퇴 이후에도 계정 정보가 데이터베이스에 남아 있어, 탈퇴한 사용자가 기존 이메일과 비밀번호로 다시 로그인할 수 있는 상황을 고려해야 했습니다.",
          en: "Because account data stays in the database after withdrawal, a withdrawn user could log in again with the same email and password.",
        },
        cause: {
          ko: "계정 정보를 남겨 두는 논리 삭제 방식을 사용했기 때문입니다.",
          en: "The service used soft deletion, which keeps account data in place.",
        },
        solution: {
          ko: "로그인 시 탈퇴 여부를 추가로 확인하고, 존재하지 않는 계정·비밀번호 불일치·탈퇴한 계정을 구분해 처리했습니다.",
          en: "I added a withdrawal check at login and handled unknown accounts, wrong passwords and withdrawn accounts separately.",
        },
        result: {
          after: { ko: "탈퇴한 계정이 정상 사용자로 인증되는 문제 방지", en: "Withdrawn accounts can no longer authenticate as active users" },
        },
      },
      {
        title: {
          ko: "사용자 정보 수정 시 다른 사용자 계정 접근 방지",
          en: "Preventing edits to other users' accounts",
        },
        problem: {
          ko: "사용자 정보 수정 기능에서 요청자가 본인이 아닌 다른 사용자의 계정을 수정할 수 있는 상황을 방지해야 했습니다.",
          en: "The profile update feature had to stop a requester from modifying someone else's account.",
        },
        cause: {
          ko: "수정 요청에 대상 사용자 정보만 전달되는 경우, 실제 요청자의 권한을 확인하지 않으면 다른 계정이 변경될 수 있습니다.",
          en: "If a request carries only the target user's details, another account could be changed without checking the requester's authority.",
        },
        solution: {
          ko: "요청 사용자와 수정 대상 사용자의 식별 정보를 비교해 일치하지 않으면 변경을 차단하고, 존재하지 않는 사용자에 대한 요청과 식별 정보가 누락되거나 형식이 올바르지 않은 경우도 구분해 검증했습니다.",
          en: "I compared the requester's identity with the target user and blocked mismatches, while separately handling unknown users and missing or malformed identifiers.",
        },
        result: {
          after: {
            ko: "정상적으로 식별된 요청자 본인의 계정만 수정 가능하도록 처리",
            en: "Only a properly identified requester can modify their own account",
          },
        },
      },
    ],
  },

  {
    id: "otboo",
    name: "Otboo",
    image: "assets/projects/otboo.jpg",
    level: { ko: "고급 팀 프로젝트", en: "Advanced Team Project" },
    service: { ko: "의류 관리 서비스", en: "Clothing Management Service" },
    summary: {
      ko: "날씨 기반 의상 추천 및 개인 옷장 관리 서비스",
      en: "Weather-based outfit recommendations and personal wardrobe management",
    },
    highlight: { ko: "회원가입 403 오류 및 보안 설정 개선", en: "Fixed sign-up 403 & security config" },
    period: "2026.08.12 ~ 2026.09.04",
    team: 5,
    role: {
      ko: "사용자(User) 도메인 및 인증·인가 기능을 담당하는 백엔드 API 개발",
      en: "Built backend APIs for the User domain and authentication/authorization",
    },
    stack: ["Java 17", "Spring Boot", "Spring Security", "Spring Data JPA", "PostgreSQL", "Flyway", "JUnit 5", "Mockito", "Gradle", "GitHub"],
    features: [
      { ko: "사용자 회원가입 및 계정 관리 API", en: "Sign-up and account management API" },
      { ko: "Spring Security 기반 로그인 및 JWT 인증·인가", en: "Spring Security login with JWT auth" },
      { ko: "사용자 정보 조회 및 커서 기반 페이지네이션", en: "User lookup with cursor-based pagination" },
      { ko: "Flyway 데이터베이스 마이그레이션 및 테스트 코드 작성", en: "Flyway migrations and test code" },
    ],
    github: "https://github.com/chaewon021734/sb13-Style_My_Closet-team04",
    cases: [
      {
        title: {
          ko: "회원가입 요청이 보안 검사 단계에서 차단되는 문제 해결",
          en: "Fixing sign-up requests blocked by security checks",
        },
        problem: {
          ko: "회원가입 기능을 테스트하는 과정에서 정상적인 사용자 정보를 전달했지만, 서버가 요청을 거부하는 접근 거부(403) 오류가 발생했습니다.",
          en: "While testing sign-up, valid user data was rejected by the server with an access-denied (403) error.",
        },
        cause: {
          ko: "회원가입 처리 과정과 보안 설정을 확인한 결과, 로그인하지 않은 사용자의 접근 제한과 요청 위조 방지(CSRF) 검사가 회원가입 요청을 차단하고 있었습니다.",
          en: "Reviewing the sign-up flow and security configuration showed that restrictions on unauthenticated users and CSRF protection were blocking the request.",
        },
        solution: {
          ko: "회원가입은 계정이 없는 사용자도 이용해야 한다는 점을 고려해, 해당 요청만 로그인 없이 접근할 수 있도록 허용하고 요청 위조 방지 검사에서 제외하도록 설정을 변경했습니다.",
          en: "Since sign-up must work for people without an account, I allowed unauthenticated access to that endpoint only and excluded it from CSRF checks.",
        },
        result: {
          before: { ko: "정상적인 회원가입 요청에도 접근 거부 오류 발생", en: "Valid sign-up requests rejected with access denied" },
          after: {
            ko: "정상 요청은 성공하고, 필수 정보가 누락된 요청은 별도의 입력값 오류로 처리되는 것을 확인",
            en: "Valid requests succeed; requests missing required fields return a separate validation error",
          },
        },
      },
      {
        title: {
          ko: "동시 회원가입 요청에 따른 이메일 중복 데이터 방지",
          en: "Preventing duplicate emails under concurrent sign-ups",
        },
        problem: {
          ko: "여러 요청이 동시에 전달되면 이메일 중복 확인과 실제 저장 사이에 다른 요청이 먼저 저장될 수 있는 상황을 고려해야 했습니다.",
          en: "With concurrent requests, another request could be saved between the duplicate check and the actual insert.",
        },
        cause: {
          ko: "저장 전에 이메일 중복 여부를 확인하는 방식만으로는 동시 요청 상황에서 중복 데이터 생성을 완전히 막기 어렵다고 판단했습니다.",
          en: "A pre-insert duplicate check alone cannot fully prevent duplicates when requests arrive at the same time.",
        },
        solution: {
          ko: "사전 이메일 중복 확인과 데이터베이스의 고유값 제약조건을 함께 활용하고, 중복 이메일 요청에는 별도의 오류 응답을 제공해 실패 원인을 확인할 수 있도록 했습니다.",
          en: "I combined the pre-check with a database unique constraint, and returned a dedicated error for duplicate emails so users can see why sign-up failed.",
        },
        result: {
          after: {
            ko: "사전 중복 검증과 DB 제약조건을 함께 적용해 동일 이메일로 여러 계정이 생성되는 상황을 방지하도록 설계",
            en: "Pre-validation plus a DB constraint prevents multiple accounts with the same email",
          },
        },
      },
      {
        title: {
          ko: "사용자 목록 조회 시 커서 기반 페이지네이션 적용",
          en: "Cursor-based pagination for the user list",
        },
        problem: {
          ko: "사용자 목록을 한 번에 반환하지 않고 일정 개수씩 나누어 조회해야 했습니다.",
          en: "The user list needed to be returned in chunks rather than all at once.",
        },
        cause: {
          ko: "데이터가 추가되거나 삭제되는 상황에서 페이지 번호를 기준으로 조회하면 일부 데이터가 중복되거나 누락될 수 있습니다.",
          en: "With page-number pagination, inserts and deletes can cause rows to be duplicated or skipped.",
        },
        solution: {
          ko: "사용자 ID를 내림차순으로 정렬하고 마지막으로 조회한 ID를 다음 조회의 기준으로 활용했으며, 한 번에 조회할 수 있는 사용자 수를 최대 100명으로 제한했습니다.",
          en: "I sorted users by ID descending, used the last fetched ID as the cursor for the next query, and capped each request at 100 users.",
        },
        result: {
          after: {
            ko: "데이터 변경 상황에서도 일관된 조회 순서를 유지하고 과도한 데이터 요청을 방지",
            en: "A consistent order is kept even as data changes, and oversized requests are prevented",
          },
        },
      },
      {
        title: {
          ko: "데이터베이스 스키마 변경에 따른 실행 환경 불일치 방지",
          en: "Preventing schema drift across environments",
        },
        problem: {
          ko: "여러 팀원이 사용자와 프로필 기능을 동시에 개발하면서, 개발 환경마다 테이블 구조가 달라지면 애플리케이션 실행 오류가 발생할 수 있었습니다.",
          en: "With several teammates building user and profile features at once, differing table structures across environments could break the application at startup.",
        },
        cause: {
          ko: "데이터베이스 구조를 개발자가 직접 생성하거나 수정하는 방식은 환경 간 스키마 차이를 만들 수 있습니다.",
          en: "Creating or altering the schema by hand lets environments drift apart.",
        },
        solution: {
          ko: "사용자·프로필 테이블 생성 과정을 순서가 있는 Flyway 마이그레이션 파일로 관리하고, 애플리케이션 실행 시 DB 구조와 사용자 정보 모델의 일치 여부를 검증하도록 설정했습니다. 팀원의 변경 사항은 최신 개발 브랜치를 기준으로 재정리하고, 필요한 보안·예외 처리·마이그레이션 파일을 복원했습니다.",
          en: "I managed user and profile table creation as ordered Flyway migrations and configured startup validation of the schema against the user model. I also rebased teammates' changes onto the latest development branch and restored the needed security, exception-handling and migration files.",
        },
        result: {
          after: {
            ko: "테이블 생성 이력을 코드로 관리하고 빌드 성공을 확인해 개발 환경의 스키마 관리 기반 마련",
            en: "Schema history now lives in code, with a successful build confirming a solid base for schema management",
          },
        },
      },
    ],
  },
];
