// ============================================================
// CCA-F 공식 Exam Guide (v0.2, 2026-06-30) 한국어 요약 번역
// 원문: instructor_..._Exam+Guide.pdf (작업 폴더에 보관)
// 비공식 학습용 요약 번역 — 정확한 내용은 반드시 원문 PDF 확인
// ============================================================
window.CCAF_GUIDE_DOC = {
  title: "시험가이드 공식문서 (한국어 요약 번역)",
  subtitle: "Claude Certified Architect – Foundations Exam Guide v0.2 (2026-06-30 기준)",
  notice: "이 문서는 개인 학습을 위한 비공식 요약 번역입니다. 표현·세부사항은 원문 PDF가 기준이며, 시험 정책은 변경될 수 있습니다.",
  sections: [
    { h: "1. 소개", body: `
<p>CCA-F(Claude Certified Architect – Foundations)는 Claude로 실무 솔루션을 구현할 때의 <b>트레이드오프 판단 능력</b>을 검증하는 자격입니다. Claude Code, Claude Agent SDK, Claude API, MCP(Model Context Protocol) — 프로덕션급 애플리케이션 구축의 핵심 기술 4가지 전반의 기초 지식을 다룹니다.</p>
<p>문항은 실제 고객 사례에서 가져온 현실적인 시나리오에 기반합니다: 고객지원 에이전트, 멀티에이전트 리서치 파이프라인, CI/CD에 Claude Code 통합, 개발자 생산성 도구, 비정형 문서의 구조화 추출 등. 개념 지식만이 아니라 아키텍처·구성·트레이드오프에 대한 <b>실무적 판단력</b>을 입증해야 합니다.</p>` },

    { h: "2. 시험 개요", body: `
<ul>
<li><b>자격명</b>: Claude Certified Architect – Foundations</li>
<li><b>문항 수</b>: 60문항 / <b>시간</b>: 120분</li>
<li><b>형식</b>: 객관식 — 정답 1개 + 오답 3개</li>
<li><b>구조</b>: 시나리오 6종 뱅크에서 4개가 무작위 출제</li>
<li><b>도메인</b>: 5개 (가중치는 콘텐츠 아웃라인 참조)</li>
<li><b>응시</b>: 온라인 감독(proctored) 또는 시험센터 / <b>응시료</b>: USD $125</li>
<li><b>채점</b>: 100–1,000 스케일 점수, 합격선 720 (합격/불합격 판정)</li>
<li><b>유효기간</b>: 취득일로부터 12개월</li>
</ul>
<p class="muted">모든 문항은 답해야 다음으로 진행할 수 있으므로 미응답 문항은 없습니다. 스케일 점수는 난이도가 조금씩 다른 시험 폼 간 점수를 등가화하기 위한 방식입니다.</p>` },

    { h: "3. 목표 응시자", body: `
<p>Claude로 프로덕션 애플리케이션을 설계·구현하는 <b>솔루션 아키텍트</b>. 다음 실무 경험을 갖춘 사람이 이상적입니다:</p>
<ul>
<li>Claude Agent SDK로 에이전틱 앱 구축 — 멀티에이전트 오케스트레이션, 서브에이전트 위임, 툴 통합, 라이프사이클 훅</li>
<li>팀 워크플로용 Claude Code 구성 — CLAUDE.md, Agent Skills, MCP 서버 통합, plan mode</li>
<li>백엔드 연동을 위한 MCP 툴·리소스 인터페이스 설계</li>
<li>신뢰할 수 있는 구조화 출력을 위한 프롬프트 엔지니어링 — JSON 스키마, few-shot, 추출 패턴</li>
<li>긴 문서·멀티턴 대화·멀티에이전트 워크플로 전반의 컨텍스트 윈도우 관리</li>
</ul>` },

    { h: "4. 시험 시나리오 6종", body: `
<ul>
<li><b>1. 고객지원 해결 에이전트</b> — Agent SDK 기반, 반품/과금분쟁/계정 이슈 처리. MCP 툴(get_customer, lookup_order, process_refund, escalate_to_human). 목표: 첫 접촉 해결 80%+ 와 적절한 에스컬레이션. <span class="muted">(주 도메인: D1·D2·D5)</span></li>
<li><b>2. Claude Code 코드 생성</b> — 커스텀 슬래시 커맨드, CLAUDE.md 구성, plan mode vs 직접 실행. <span class="muted">(D3·D5)</span></li>
<li><b>3. 멀티에이전트 리서치 시스템</b> — 코디네이터가 웹검색/문서분석/종합/보고서 서브에이전트에 위임, 출처 있는 보고서 생성. <span class="muted">(D1·D2·D5)</span></li>
<li><b>4. Claude 개발자 생산성</b> — 코드베이스 탐색, 레거시 이해, 보일러플레이트 생성. 내장 툴(Read/Write/Bash/Grep/Glob) + MCP. <span class="muted">(D2·D3·D1)</span></li>
<li><b>5. CI를 위한 Claude Code</b> — 자동 코드리뷰·테스트 생성·PR 피드백, 거짓 양성 최소화. <span class="muted">(D3·D4)</span></li>
<li><b>6. 구조화 데이터 추출</b> — 비정형 문서에서 추출, JSON 스키마 검증, 엣지 케이스 처리. <span class="muted">(D4·D5)</span></li>
</ul>` },

    { h: "5. 도메인 1: 에이전틱 아키텍처 & 오케스트레이션 (27%)", body: `
<ul>
<li><b>1.1 에이전틱 루프</b> — stop_reason("tool_use"/"end_turn") 기반 제어 흐름, 툴 결과의 대화 이력 추가. 안티패턴: 자연어 파싱 종료, 반복 상한을 1차 종료 수단으로 사용, 텍스트 존재 여부로 완료 판단.</li>
<li><b>1.2 코디네이터-서브에이전트 패턴</b> — 허브-앤-스포크(모든 통신은 코디네이터 경유), 서브에이전트의 격리 컨텍스트(자동 상속 없음), 작업 분해·위임·집계. 과도하게 좁은 분해는 커버리지 누락 위험.</li>
<li><b>1.3 서브에이전트 호출·컨텍스트 전달</b> — Task 툴로 생성(allowedTools에 "Task" 필요), 선행 발견을 프롬프트에 명시적으로 포함, 메타데이터(출처 URL 등) 분리 구조화, 병렬 생성은 한 응답에 여러 Task 호출.</li>
<li><b>1.4 강제·인계 패턴</b> — 프로그램적 강제(훅, 선행조건 게이트) vs 프롬프트 지시(비영 실패율). 금전 작업 전 본인확인 등엔 결정론적 강제. 에스컬레이션 시 구조화 인계(고객 ID, 근본 원인, 권고 조치).</li>
<li><b>1.5 Agent SDK 훅</b> — PostToolUse로 이질적 데이터 정규화(타임스탬프 형식 등), 툴 호출 가로채기로 정책 위반 차단($500 초과 환불 등). 보장이 필요하면 훅, 확률적 준수면 프롬프트.</li>
<li><b>1.6 작업 분해 전략</b> — 예측 가능한 다면 리뷰엔 고정 순차(프롬프트 체이닝: 파일별 분석 + 교차 통합 패스), 개방형 조사엔 발견 기반 동적 분해.</li>
<li><b>1.7 세션 상태·재개·분기</b> — --resume &lt;세션명&gt;으로 재개, fork_session으로 공유 베이스라인에서 발산 탐색, 재개 시 변경 파일 통지, 툴 결과가 낡았으면 요약 주입 새 세션이 더 신뢰할 수 있음.</li>
</ul>` },

    { h: "6. 도메인 2: 툴 설계 & MCP 통합 (18%)", body: `
<ul>
<li><b>2.1 툴 인터페이스 설계</b> — 툴 설명이 LLM 툴 선택의 1차 메커니즘. 입력 형식·예시 쿼리·엣지 케이스·유사 툴 대비 경계를 설명에 포함. 겹치는 설명은 오라우팅 유발, 시스템 프롬프트의 키워드 민감 지시가 설명을 덮어쓸 수 있음. 범용 툴은 목적별 툴로 분리.</li>
<li><b>2.2 구조화 에러 응답</b> — MCP isError 플래그, 오류 분류(일시적/검증/비즈니스/권한), errorCategory + isRetryable + 사람이 읽을 설명. 획일적 "Operation failed"는 회복 판단 불가. 접근 실패와 '유효한 빈 결과' 구분.</li>
<li><b>2.3 툴 배분·tool_choice</b> — 과다 툴(18개 vs 4–5개)은 선택 신뢰성 저하. 역할별 범위 지정 + 고빈도 요구엔 범위 제한 교차 툴(예: synthesis용 verify_fact). tool_choice: "auto"/"any"/특정 툴 강제.</li>
<li><b>2.4 MCP 서버 통합</b> — 프로젝트 범위 .mcp.json(팀 공유) vs 사용자 범위 ~/.claude.json(개인), ${'$'}{ENV} 환경변수 확장으로 시크릿 미커밋, 리소스로 콘텐츠 카탈로그 노출해 탐색 호출 감소, 표준 연동은 커뮤니티 서버 우선.</li>
<li><b>2.5 내장 툴 선택</b> — Grep=내용 검색, Glob=경로 패턴, Read/Write=전체 파일, Edit=고유 텍스트 매칭 수정(실패 시 Read+Write 폴백). Grep으로 진입점 찾고 Read로 흐름 추적하는 점진적 이해.</li>
</ul>` },

    { h: "7. 도메인 3: Claude Code 구성 & 워크플로 (20%)", body: `
<ul>
<li><b>3.1 CLAUDE.md 계층</b> — 사용자(~/.claude/CLAUDE.md, 개인 전용)/프로젝트/디렉터리 계층, @import로 모듈화, .claude/rules/로 주제별 분리, /memory로 로드된 메모리 파일 진단.</li>
<li><b>3.2 슬래시 커맨드·스킬</b> — .claude/commands/(팀 공유) vs ~/.claude/commands/(개인). 스킬 frontmatter: context: fork(격리 실행, 메인 대화 오염 방지), allowed-tools(툴 제한), argument-hint. 스킬=온디맨드, CLAUDE.md=상시 로드.</li>
<li><b>3.3 경로별 규칙</b> — .claude/rules/의 YAML frontmatter paths 글롭(예: **/*.test.tsx)으로 조건부 로드, 산재한 파일엔 디렉터리별 CLAUDE.md보다 우수.</li>
<li><b>3.4 plan mode vs 직접 실행</b> — plan mode: 대규모 변경·복수 유효 접근·아키텍처 결정. 직접 실행: 범위가 명확한 단순 변경. Explore 서브에이전트로 장황한 탐색을 격리해 메인 컨텍스트 보존.</li>
<li><b>3.5 반복 개선 기법</b> — 산문 지시가 비일관적이면 구체적 입/출력 예시 2–3개, 테스트 주도 반복(실패 공유로 개선), 인터뷰 패턴(구현 전 질문으로 설계 고려사항 표면화), 상호작용하는 이슈는 한 메시지·독립 이슈는 순차.</li>
<li><b>3.6 CI/CD 통합</b> — -p(--print) 비대화형 모드, --output-format json + --json-schema로 기계 파싱 출력, CLAUDE.md로 CI 컨텍스트 제공(테스트 표준·픽스처), 세션 컨텍스트 격리(생성 세션은 자기 리뷰에 취약 — 독립 리뷰 인스턴스), 재리뷰 시 이전 발견 포함해 신규만 보고.</li>
</ul>` },

    { h: "8. 도메인 4: 프롬프트 엔지니어링 & 구조화 출력 (20%)", body: `
<ul>
<li><b>4.1 명시적 기준</b> — 모호한 지시("정확한지 확인") 대신 명시적 기준. "보수적으로" 같은 일반 지시는 정밀도 개선 실패. 거짓 양성 많은 카테고리는 일시 비활성화로 신뢰 회복. 심각도 수준별 구체 코드 예시.</li>
<li><b>4.2 few-shot</b> — 상세 지시로도 비일관적일 때 가장 효과적. 모호 사례 2–4개 + 선택 이유(추론) 포함 → 새로운 패턴으로 일반화. 형식 시연·거짓 양성 감소·다양한 문서 구조 처리에 활용.</li>
<li><b>4.3 tool_use + JSON 스키마</b> — 스키마 준수 보장(문법 오류 제거, 단 의미 오류는 별도), tool_choice "auto"/"any"/강제의 구분, 원본에 없을 수 있는 필드는 nullable(필수 지정은 환각 유발), enum "unclear"·"other"+상세 필드 패턴.</li>
<li><b>4.4 검증·재시도 루프</b> — 재시도 시 구체적 검증 오류를 프롬프트에 첨부. 정보가 원본에 없으면 재시도 무효(형식·구조 오류만 유효). detected_pattern 필드로 거짓 양성 패턴 분석, calculated_total vs stated_total 자가 검증.</li>
<li><b>4.5 배치 처리</b> — Batches API: 50% 절감, 최대 24시간, 지연 SLA 없음. 차단형 워크플로 부적합·야간/주간 작업 적합. 요청 중간 툴 호출 불가(멀티턴 미지원). custom_id로 상관관계, 실패분만 수정 후 재제출, 대량 처리 전 샘플로 프롬프트 정제.</li>
<li><b>4.6 멀티 인스턴스·멀티 패스 리뷰</b> — 자기 리뷰 한계(생성 추론 컨텍스트 보유) → 독립 인스턴스 리뷰. 대형 리뷰는 파일별 패스 + 교차 파일 통합 패스로 주의력 희석 방지.</li>
</ul>` },

    { h: "9. 도메인 5: 컨텍스트 관리 & 신뢰성 (15%)", body: `
<ul>
<li><b>5.1 장기 대화 컨텍스트</b> — 점진적 요약이 수치·날짜를 모호하게 만드는 위험 → 거래 사실을 '사건 사실' 블록으로 요약 밖 유지. "Lost in the middle" 효과 → 핵심 요약을 앞에, 섹션 헤더로 조직. 장황한 툴 출력은 관련 필드만 남기고 절삭.</li>
<li><b>5.2 에스컬레이션·모호성 해소</b> — 트리거: 고객의 명시적 인간 요청(즉시 존중), 정책 공백/예외, 진행 불가. 감성 기반·자가 신뢰도는 복잡도의 신뢰할 수 없는 대리 지표. 다중 일치 시 휴리스틱 선택 대신 추가 식별자 요청.</li>
<li><b>5.3 에러 전파</b> — 구조화 에러 컨텍스트(실패 유형·시도한 쿼리·부분 결과·대안)로 코디네이터의 지능적 복구. 침묵 억제(빈 결과를 성공으로)와 단일 실패 전체 종료 모두 안티패턴. 일시 오류는 서브에이전트 로컬 복구 후 해결 불가만 전파.</li>
<li><b>5.4 대규모 코드베이스 탐색</b> — 컨텍스트 열화(구체 클래스 대신 "흔한 패턴" 언급) → 스크래치패드 파일로 핵심 발견 지속. 서브에이전트 위임으로 장황한 출력 격리, 매니페스트 기반 크래시 복구, /compact.</li>
<li><b>5.5 인간 리뷰·신뢰도 보정</b> — 총계 정확도(97%)가 특정 문서 유형의 저성능을 가릴 수 있음 → 문서 유형·필드별 세분 검증, 고신뢰 추출의 층화 무작위 샘플링, 라벨된 검증 세트로 필드 수준 신뢰도 보정, 저신뢰·모순 원본은 인간 리뷰 라우팅.</li>
<li><b>5.6 출처 보존·불확실성</b> — 요약 과정의 출처 소실 방지: 주장-출처 매핑을 구조화해 종합 단계까지 보존. 신뢰할 만한 출처 간 상충 통계는 임의 선택 대신 출처 표기와 함께 병기, 발행/수집 날짜 필수(시점 차이를 모순으로 오독 방지), 콘텐츠 유형별 적절한 렌더링(재무=표, 뉴스=산문).</li>
</ul>` },

    { h: "10. 샘플 문항 12개", body: `
<p>공식 가이드의 샘플 문항 12개(시나리오별 2개씩)는 이 앱의 <b>연습문제</b>에 O01~O12로 전부 수록되어 있습니다 (한국어 번역 + '영어로 보기' 토글).</p>
<p><button class="btn" onclick="go('quiz')">연습문제에서 풀기 ▶</button></p>` },

    { h: "11. 출제 범위 (In-Scope)", body: `
<p>명시적으로 출제되는 주제: 에이전틱 루프(stop_reason 제어·종료 조건), 멀티에이전트 오케스트레이션(코디네이터 패턴·병렬 실행·반복 정제), 서브에이전트 컨텍스트(명시적 전달·매니페스트 복구), 툴 인터페이스 설계(설명·분리 vs 통합·네이밍), MCP 툴·리소스·서버 구성(프로젝트/사용자 범위·환경변수 확장), 에러 처리·전파, 에스컬레이션 판단, CLAUDE.md 계층·@import·rules 글롭, 커맨드·스킬(context: fork, allowed-tools, argument-hint), plan mode vs 직접 실행, 반복 개선(예시·TDD·인터뷰 패턴), tool_use 구조화 출력(스키마·tool_choice·nullable), few-shot, 배치 처리(적합성·custom_id 실패 처리), 컨텍스트 최적화(출력 절삭·사실 추출·위치 인지 배치), 인간 리뷰 워크플로(신뢰도 보정·층화 샘플링), 정보 출처(주장-출처 매핑·시점 데이터·상충 표기).</p>` },

    { h: "12. 출제 제외 (Out-of-Scope)", body: `
<p>다음 주제는 출제되지 않습니다: 파인튜닝·커스텀 모델 학습, API 인증·과금·계정 관리, 특정 언어/프레임워크 상세 구현, MCP 서버 호스팅 인프라, Claude 내부 아키텍처·학습 과정, Constitutional AI·RLHF, 임베딩·벡터 DB, computer use, 비전/이미지, 스트리밍 구현, 레이트 리밋·요금 계산, OAuth·키 로테이션, 클라우드 벤더별 설정, 벤치마킹, prompt caching 상세(존재만 알면 됨), 토크나이저 상세.</p>` },

    { h: "13. 준비 권장사항 · 실습 4종", body: `
<p><b>준비 권장</b>: ① Agent SDK로 에이전트 구축(루프·툴 호출·에러 처리·세션·서브에이전트) ② 실제 프로젝트에 Claude Code 구성(CLAUDE.md 계층·rules·frontmatter 스킬·MCP 서버) ③ MCP 툴 설계·테스트(설명 차별화·구조화 에러·모호 요청 선택 신뢰성) ④ 구조화 추출 파이프라인(tool_use 스키마·검증-재시도·nullable·배치) ⑤ 프롬프트 기법 연습(모호 사례 few-shot·명시적 기준·멀티패스 리뷰) ⑥ 컨텍스트 관리 패턴(사실 추출·스크래치패드·서브에이전트 위임) ⑦ 에스컬레이션·인간 개입 패턴.</p>
<p><b>공식 실습 4종</b> (이 앱 '학습전략' 탭의 실습과 대응):</p>
<ul>
<li><b>실습 1</b> — Agent SDK 에이전트 루프: stop_reason 제어, 구조화 에러, 세션 재개/포크, 병렬 서브에이전트와 컨텍스트 전달</li>
<li><b>실습 2</b> — Claude Code 팀 구성: CLAUDE.md 계층과 @import, rules 글롭, context: fork 스킬, .mcp.json 환경변수 확장, plan mode 비교 실험</li>
<li><b>실습 3</b> — 구조화 추출 파이프라인: nullable·enum 스키마, 검증-재시도 루프(해결 가능/불가 오류 구분), 형식 다양성 few-shot, 배치 100건 + custom_id 실패 재제출, 신뢰도 기반 인간 리뷰 라우팅</li>
<li><b>실습 4</b> — 멀티에이전트 리서치: Task 병렬 호출 지연 측정, 주장-출처-날짜 구조화 출력, 타임아웃 시뮬레이션과 구조화 에러 전파, 상충 데이터 병기</li>
</ul>` },

    { h: "14. 부록: 기술·개념 체크리스트", body: `
<ul>
<li><b>Claude Agent SDK</b> — 에이전트 정의, 에이전틱 루프, stop_reason, 훅(PostToolUse·툴 호출 가로채기), Task 툴 서브에이전트 생성, allowedTools</li>
<li><b>MCP</b> — 서버·툴·리소스, isError, 툴 설명, 툴 배분, .mcp.json, 환경변수 확장</li>
<li><b>Claude Code</b> — CLAUDE.md 계층, .claude/rules/ 경로 글롭, .claude/commands/, .claude/skills/ frontmatter(context: fork, allowed-tools, argument-hint), plan mode, /memory, /compact, --resume, fork_session, Explore 서브에이전트</li>
<li><b>Claude Code CLI</b> — -p/--print, --output-format json, --json-schema</li>
<li><b>Claude API</b> — tool_use + JSON 스키마, tool_choice(auto/any/강제), stop_reason(tool_use/end_turn), max_tokens, 시스템 프롬프트</li>
<li><b>Message Batches API</b> — 50% 절감, 최대 24시간, custom_id, 폴링, 멀티턴 툴 호출 미지원</li>
<li><b>JSON Schema / Pydantic</b> — 필수 vs 선택, enum, nullable, "other"+상세 패턴, 의미 검증과 재시도 루프</li>
<li><b>기타</b> — 내장 툴 선택 기준, few-shot, 프롬프트 체이닝, 컨텍스트 윈도우 관리(토큰 예산·lost-in-the-middle·스크래치패드), 세션 관리, 신뢰도 점수·층화 샘플링</li>
</ul>
<p class="muted">원문: Exam Guide Version 0.2, Last Updated: June 30 2026</p>` }
  ]
};
