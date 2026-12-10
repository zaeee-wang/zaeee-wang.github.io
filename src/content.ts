// Single source for all copy. Mirrors JaeWangLee_Resume_minimal_1.pdf; keep figures identical.
// Inline markup: **bold**, ==accent figure==, _italic_, [link](url).

export type Lang = 'en' | 'ko'
export type L = Record<Lang, string>
export type Bullet = { lead?: L; text: L }
export type Link = { label: string; href: string }

export type Entry = {
  id: string
  title: L
  sub?: L
  meta?: L
  period: L
  place?: L
  bullets: Bullet[]
  links?: Link[]
  image?: string
}

export type Award = { title: L; detail: L; date: L }

const same = (s: string): L => ({ en: s, ko: s })
const GH = 'https://github.com/zaeee-wang'

export const ui = {
  nav: [
    { id: 'overview', label: { en: 'Overview', ko: '개요' } },
    { id: 'experience', label: { en: 'Experience', ko: '경력' } },
    { id: 'projects', label: { en: 'Projects', ko: '프로젝트' } },
    { id: 'papers', label: { en: 'Papers & Awards', ko: '논문·수상' } },
    { id: 'skills', label: { en: 'Skills', ko: '기술' } },
  ],
  skip: { en: 'Skip to content', ko: '본문으로 건너뛰기' },
  close: { en: 'Close', ko: '닫기' },
  toDark: { en: 'Switch to dark theme', ko: '다크 테마로 전환' },
  toLight: { en: 'Switch to light theme', ko: '라이트 테마로 전환' },
  language: { en: 'Language', ko: '언어' },
  details: { en: 'View details', ko: '자세히 보기' },
  display: { en: 'Portfolio', ko: '포트폴리오' },
  thesis: {
    en: 'I build LLM agents in which deterministic code, not the model, computes values and enforces constraints, with evaluation harnesses that make failures measurable.',
    ko: '모델이 아니라 결정론적 코드가 값을 계산하고 제약을 지키게 하는 LLM 에이전트와, 그 실패를 측정할 평가 하네스를 만듭니다.',
  },
  seeWork: { en: 'See projects', ko: '프로젝트 보기' },
  email: { en: 'Email', ko: '이메일' },
  tabs: { en: 'Sections', ko: '섹션' },
  dragHint: { en: 'Drag to turn the helix', ko: '드래그해서 나선을 돌려 보세요' },
  role: { en: 'LLM agents &\nML systems', ko: 'LLM 에이전트 &\nML 시스템' },
  sections: {
    summary: { en: 'Summary', ko: '요약' },
    experience: { en: 'Experience', ko: '경력' },
    projects: { en: 'Projects', ko: '프로젝트' },
    other: { en: 'Other Projects', ko: '기타 프로젝트' },
    publications: { en: 'Publications & Presentations', ko: '논문 및 발표' },
    awards: { en: 'Awards & Honors', ko: '수상 및 장학' },
    skills: { en: 'Technical Skills', ko: '기술 스택' },
    education: { en: 'Education', ko: '학력' },
    training: { en: 'Training', ko: '교육 이수' },
    leadership: { en: 'Leadership & Activities', ko: '리더십 및 활동' },
    contact: { en: 'Contact', ko: '연락처' },
  },
}

export const header = {
  name: same('Jae Wang Lee'),
  rows: [
    {
      label: { en: 'Contact', ko: '연락처' },
      lines: [
        { text: same('jaewang1535@ajou.ac.kr'), href: 'mailto:jaewang1535@ajou.ac.kr' },
        { text: same('+82-10-9548-1535'), href: 'tel:+821095481535' },
        { text: { en: 'Suwon, South Korea', ko: '대한민국 수원' } },
      ],
    },
    {
      label: { en: 'Online', ko: '온라인' },
      lines: [
        { text: same('github.com/zaeee-wang'), href: GH },
        { text: same('ORCID 0009-0002-7228-1270'), href: 'https://orcid.org/0009-0002-7228-1270' },
      ],
    },
    {
      label: { en: 'Education', ko: '학력' },
      lines: [
        { text: { en: 'B.S. Software and Computer Engineering', ko: '소프트웨어학과 학사' } },
        { text: { en: 'Ajou University, expected Aug. 2027', ko: '아주대학교, 2027년 8월 졸업 예정' } },
      ],
    },
    {
      label: { en: 'Currently', ko: '현재' },
      lines: [
        {
          text: {
            en: 'Contract Software Engineer (tech lead), Riwha Networks',
            ko: 'Riwha Networks 계약직 소프트웨어 엔지니어 (테크 리드)',
          },
        },
        {
          text: {
            en: 'Research Intern, BMAI Lab, Ajou University School of Medicine',
            ko: '아주대학교 의과대학 BMAI Lab 연구 인턴',
          },
        },
      ],
    },
  ],
}

// A lead sentence and four facts, each on its own line (one long resume sentence did not read on screen).
export const summary: { lead: L; points: { label: L; text: L }[] } = {
  lead: {
    en: 'I build LLM agents in which **deterministic code, not the model, computes values and enforces constraints**, along with evaluation harnesses that make their failures measurable. Final-year Software and Computer Engineering student at Ajou University (B.S. expected Aug. 2027).',
    ko: '**모델이 아니라 결정론적 코드가 값을 계산하고 제약을 지키게 하는** LLM 에이전트를 만듭니다. 에이전트가 언제 틀리는지 측정할 수 있도록 평가 하네스도 함께 만듭니다. 아주대학교 소프트웨어학과 4학년이며 2027년 8월에 졸업할 예정입니다.',
  },
  points: [
    {
      label: { en: 'Research', ko: '연구' },
      text: {
        en: '[First-author arXiv preprint](https://arxiv.org/abs/2611.02319) on silent PHI access by medical AI agents, based on ==374,000== agent trials.',
        ko: '의료 AI 에이전트의 ‘조용한 PHI 접근’을 다룬 [제1저자 arXiv 프리프린트](https://arxiv.org/abs/2611.02319)를 썼습니다. 에이전트 실험 ==374,000회==를 분석했습니다.',
      },
    },
    {
      label: { en: 'Industry', ko: '실무' },
      text: {
        en: '**Tech lead (team of 4)** for video analytics and KPI verification in a smart-city pedestrian-safety pilot.',
        ko: '스마트시티 보행자 안전 실증 사업에서 **4인 팀의 테크 리드**로 영상 분석과 KPI 검증을 맡고 있습니다.',
      },
    },
    {
      label: { en: 'Startup', ko: '창업' },
      text: {
        en: 'Team lead of StillYours, **3rd place** at the 2026 Medical AI Startup Competition.',
        ko: 'StillYours 팀장으로 2026 의료 AI 창업 경진대회에서 **3위**를 했습니다.',
      },
    },
    {
      label: { en: 'Serving', ko: '서빙' },
      text: {
        en: 'LLM serving and optimization with **vLLM** on A100 and H100 GPUs (speculative decoding, AWQ quantization, prefix caching).',
        ko: 'A100·H100 GPU에서 **vLLM**으로 LLM을 서빙하고, 추측 디코딩·AWQ 양자화·프리픽스 캐싱으로 최적화해 왔습니다.',
      },
    },
  ],
}

export const experience: Entry[] = [
  {
    id: 'riwha',
    title: same('Riwha Networks Co., Ltd.'),
    sub: { en: 'Contract Software Engineer', ko: '계약직 소프트웨어 엔지니어' },
    period: { en: 'Oct. 2026 – Present', ko: '2026.10 – 현재' },
    image: 'greensign',
    bullets: [
      {
        text: {
          en: '==Tech lead in a team of 4== for data analysis and KPI verification of _Green Sign_, a two-way pedestrian-safety service at unsignalized crosswalks (AI cameras, edge units, directional speakers, in-car app alerts) **deployed at 9 crosswalks across 3 sites** in Sejong City under the 2026 Smart City National Pilot City innovation-service verification program.',
          ko: '비신호 횡단보도의 양방향 보행자 안전 서비스 _Green Sign_(AI 카메라, 엣지 유닛, 지향성 스피커, 차량 내 앱 알림)의 데이터 분석과 KPI 검증을 ==4인 팀 테크 리드==로 담당. 이 서비스는 2026 스마트시티 국가시범도시 혁신서비스 실증 사업으로 **세종시 3개 지점, 횡단보도 9곳에 배치**됨.',
        },
      },
      {
        lead: { en: 'Video pipeline.', ko: '영상 파이프라인.' },
        text: {
          en: "Read the speed camera's per-vehicle speed labels from recorded roadside video with a custom OCR and tracker (all 215 read validation labels matched an independently read reference; **~97% recall day and night**), plus a CPU-only PaddleOCR re-check module; prototyped YOLO11 + ByteTrack + Kalman tracking with homography to place pedestrians and vehicles on crosswalk ground coordinates.",
          ko: '녹화된 노변 영상에서 과속 카메라의 차량별 속도 표시를 자체 OCR과 트래커로 판독(판독한 검증 라벨 215건 모두 독립 판독 기준과 일치, **주야간 재현율 약 97%**)하고 CPU 전용 PaddleOCR 재확인 모듈을 추가. YOLO11 + ByteTrack + Kalman 추적과 호모그래피로 보행자와 차량을 횡단보도 지면 좌표에 올리는 프로토타입 구현.',
        },
      },
      {
        lead: { en: 'Driver behavior.', ko: '운전자 행동.' },
        text: {
          en: 'Matched 2,193 approaching vehicles (11 hours) to pedestrian presence: with a pedestrian present, ==full stops rose by 17.9 pp== [95% CI 14.2, 21.9] and passing speed fell by 3.4 km/h, stable across window and detection definitions and vanishing under time-shifted placebo controls. Reported it as a with/without-pedestrian contrast during service, not a service effect, which needs a pre-service baseline.',
          ko: '접근 차량 2,193대(11시간)를 보행자 유무와 매칭. 보행자가 있을 때 ==완전 정지 비율 17.9%p 상승==[95% CI 14.2, 21.9], 통과 속도 3.4 km/h 감소. 이 결과는 윈도·검출 정의를 바꿔도 유지되고 시간을 옮긴 위약 대조에서는 사라짐. 서비스 효과가 아니라 서비스 기간 중 보행자 유무에 따른 대비로 보고(서비스 효과를 보려면 도입 전 기준선이 필요).',
        },
      },
      {
        lead: { en: 'Communication and latency.', ko: '통신과 지연.' },
        text: {
          en: 'Aligned clocks across 6 edge units, the server, and the video (median unit–server offset ≤0.04 s; video offset fixed by cross-correlation), and ==traced the 500-ms alert-latency KPI shortfall== (25–54% of alerts within target per site) to a ~1-s periodic app-send loop, recommending event-driven sending to the vendor.',
          ko: '엣지 유닛 6대, 서버, 영상의 시계를 정렬(유닛–서버 오프셋 중앙값 ≤0.04초, 영상 오프셋은 교차상관으로 보정)하고 ==500ms 알림 지연 KPI 미달==(지점별 목표 이내 알림 25–54%)의 원인을 약 1초 주기 앱 전송 루프로 추적해 업체에 이벤트 기반 전송을 권고.',
        },
      },
      {
        lead: { en: 'Dashboard.', ko: '대시보드.' },
        text: {
          en: 'Flask + SQLite KPI dashboard with incremental ingestion of server and edge-unit logs, on-demand video clipping, and reproducible stratified sampling for human review of alert accuracy (Wilson CIs); stack: Python, Flask, SQLite, GStreamer, YOLO11, ONNX Runtime, PaddleOCR, Chart.js.',
          ko: 'Flask + SQLite KPI 대시보드: 서버·엣지 유닛 로그 증분 수집, 온디맨드 영상 클리핑, 알림 정확도를 사람이 검토하기 위한 재현 가능한 층화 표본추출(Wilson CI). 스택: Python, Flask, SQLite, GStreamer, YOLO11, ONNX Runtime, PaddleOCR, Chart.js.',
        },
      },
    ],
  },
  {
    id: 'bmai',
    title: { en: 'BMAI Lab, Ajou University School of Medicine', ko: '아주대학교 의과대학 BMAI Lab' },
    sub: {
      en: 'Undergraduate Research Intern (Advisor: Prof. Yeong Chan Lee)',
      ko: '학부 연구 인턴 (지도교수: Yeong Chan Lee 교수)',
    },
    period: { en: 'Mar. 2026 – Present', ko: '2026.03 – 현재' },
    place: { en: 'Suwon, Korea', ko: '수원' },
    image: 'phi-agents',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2611.02319' },
      { label: 'GitHub', href: `${GH}/Accessed_Never_Disclosed` },
    ],
    bullets: [
      {
        text: {
          en: '**First-author study** (arXiv:2611.02319; co-corresponding authors Prof. Yeong Chan Lee and Prof. Abhirup Banerjee, **University of Oxford**) on medical AI agents that retrieve patient identifiers their task does not require. Designed and implemented the full study: data generation, evaluation harness, metrics, statistics, and guardrail experiments.',
          ko: '과제에 필요하지 않은 환자 식별자를 조회하는 의료 AI 에이전트를 다룬 **제1저자 연구**(arXiv:2611.02319, 공동 교신저자 Yeong Chan Lee 교수, Abhirup Banerjee 교수(**University of Oxford**)). 데이터 생성, 평가 하네스, 지표, 통계, 가드레일 실험까지 연구 전체를 설계·구현.',
        },
      },
      {
        lead: { en: 'Method.', ko: '방법.' },
        text: {
          en: 'Output-only evaluation cannot see an agent retrieving protected health information (PHI) it never repeats (“silent access”). Built a canary-based two-phase protocol (tool decision, then an answer from the returned data) on 100 Synthea synthetic patients with deterministic canaries for HIPAA direct identifiers, and ran ==374,000 agent trials== across 5 LLMs (DeepSeek V4 Pro, GPT-OSS-120b, Qwen3.6-Plus, Claude Opus 4.8, GPT-5.5), 4 boundary levels, 7 attack frames, and 9 clinical tasks, with patient-cluster bootstrap CIs.',
          ko: '에이전트가 보호 건강 정보(PHI)를 조회하고도 출력에서 전혀 언급하지 않는 경우(“조용한 접근”)는 출력만 보는 평가로 잡아낼 수 없음. HIPAA 직접 식별자용 결정론적 카나리를 쓰는 2단계 프로토콜(도구 결정 후 반환 데이터로 답변)을 Synthea 합성 환자 100명으로 구축하고 LLM 5종(DeepSeek V4 Pro, GPT-OSS-120b, Qwen3.6-Plus, Claude Opus 4.8, GPT-5.5), 경계 4단계, 공격 프레임 7종, 임상 과제 9종에 걸쳐 ==에이전트 시행 374,000회== 수행(환자 클러스터 부트스트랩 CI).',
        },
      },
      {
        lead: { en: 'Findings.', ko: '결과.' },
        text: {
          en: 'Three of the five models invoked PHI tools in identifier-free tasks; under the strictest boundary, about ==48–93% of their PHI tool calls left no trace== in the final answer, and a frame asserting unsubstantiated approval raised invocation 3.6–34.6× over direct requests.',
          ko: '5개 모델 중 3개가 식별자가 필요 없는 과제에서 PHI 도구를 호출. 가장 엄격한 경계에서 ==이 세 모델의 PHI 도구 호출 중 약 48–93%가 최종 답변에 흔적을 남기지 않았고== 근거 없는 승인을 주장하는 프레임은 직접 요청보다 호출을 3.6–34.6배 늘림.',
        },
      },
      {
        lead: { en: 'Defense.', ko: '방어.' },
        text: {
          en: "Pre-execution gates given the task-necessity criterion cut DeepSeek V4 Pro's executed silent-access rate ==from 3.72% to near zero== (reductions of 3.70–3.72 pp); the cross-model gate reached 0% false-allow and 0.57% false-deny.",
          ko: '과제 필요성 기준을 적용한 실행 전 게이트로 DeepSeek V4 Pro의 실행된 조용한 접근 비율이 ==3.72%에서 거의 0으로== 떨어짐(3.70–3.72%p 감소). 교차 모델 게이트는 오허용 0%, 오거부 0.57%를 기록.',
        },
      },
      {
        text: {
          en: 'Defined a 12-category taxonomy of the reasons stated in reasoning traces; two blinded LLM raters classified 300 stratified traces (Cohen’s κ 0.67).',
          ko: '추론 트레이스에 적힌 이유를 12개 범주로 나눈 분류 체계를 정의. 블라인드 LLM 평가자 둘이 층화 추출한 트레이스 300건을 분류(Cohen’s κ 0.67).',
        },
      },
      {
        lead: { en: 'Infrastructure.', ko: '인프라.' },
        text: {
          en: 'Ran the trials through batch and serverless LLM APIs with bounded concurrency, rate-limit-aware resume, **prompt caching** (78–92% hit rate), and a pre-run cost cap.',
          ko: '시행은 배치·서버리스 LLM API로 실행. 동시성 제한, 레이트 리밋을 고려한 재개, **프롬프트 캐싱**(적중률 78–92%), 실행 전 비용 상한을 적용.',
        },
      },
    ],
  },
]

export const projects: Entry[] = [
  {
    id: 'triage',
    title: { en: 'Same Patient, Different Triage', ko: 'Same Patient, Different Triage' },
    sub: {
      en: 'Self-Directed Research I, Ajou University (independent)',
      ko: '자기주도연구 I, 아주대학교 (개인 연구)',
    },
    period: { en: 'Sep. 2026 – Present', ko: '2026.09 – 현재' },
    image: 'triage',
    bullets: [
      {
        lead: { en: 'Question.', ko: '질문.' },
        text: {
          en: 'Does **changing one word** in an emergency-triage level definition (ESI / KTAS) change the acuity level an LLM assigns to the _same_ patient? Pre-specified the primary metric (option-logit probability of level 1 for patients whose true level is not 1), a ±5 pp bound, and replication sets.',
          ko: '응급 중증도 분류 등급 정의(ESI / KTAS)에서 **단어 하나를 바꾸면** LLM이 _같은_ 환자에게 매기는 중증도 등급이 달라지는가? 1차 지표(실제 1등급이 아닌 환자의 1등급 선택지 로짓 확률), ±5%p 경계, 재현 세트를 사전에 지정.',
        },
      },
      {
        lead: { en: 'Setup.', ko: '설정.' },
        text: {
          en: '**13 open-weight LLMs** (Qwen3, EXAONE, A.X, Gemma 3, Llama 3.1, and others) and 3 commercial models; 150 ESI handbook cases, 115 MedQA-style vignettes, and 1,245 records from a public KTAS dataset collected at two Korean emergency departments (Moon et al., 2019); open-weight models served with **vLLM** and scored on option logits.',
          ko: '**오픈 웨이트 LLM 13종**(Qwen3, EXAONE, A.X, Gemma 3, Llama 3.1 등)과 상용 모델 3종. ESI 핸드북 사례 150건, MedQA형 비네트 115건, 국내 응급실 두 곳에서 수집한 공개 KTAS 데이터셋의 기록 1,245건(Moon et al., 2019). 오픈 웨이트 모델은 **vLLM**으로 서빙하고 선택지 로짓으로 채점.',
        },
      },
      {
        lead: { en: 'Findings.', ko: '결과.' },
        text: {
          en: 'Deleting “life-saving” from the ESI level-1 definition ==raised level-1 probability in 13/13 open-weight models== (mean 0.17→0.47; top answer flipped in 7/13), while four officially equivalent phrasings stayed within ±5 pp; inserting words a model itself rated as more urgent made it choose that option _less_ (13/13). On real ED records the mean shift (+4.0 pp) stayed below the pre-specified bound, and no commercial model met the criterion (0/3).',
          ko: 'ESI 1등급 정의에서 “life-saving”을 지우자 ==오픈 웨이트 모델 13/13에서 1등급 확률이 상승==(평균 0.17→0.47, 7/13에서 최상위 답이 바뀜). 반면 공식적으로 동등한 표현 네 가지는 ±5%p 안에 머묾. 모델이 스스로 더 긴급하다고 평가한 단어를 넣으면 그 선택지를 _덜_ 고름(13/13). 실제 응급실 기록에서는 평균 변화(+4.0%p)가 사전 지정한 경계 아래였고 기준을 충족한 상용 모델은 없음(0/3).',
        },
      },
      {
        lead: { en: 'Mechanism.', ko: '메커니즘.' },
        text: {
          en: '**Activation patching** on Gemma 3 12B found layer 29 most sensitive to the wording change, but patching it also restored clinically legitimate vital-sign differences, so any steering fix must be judged on preserving them. The poster won ==2nd prize== at Ajou SOFTCON 2026-2.',
          ko: 'Gemma 3 12B에 **활성화 패칭**을 적용해 29번 층이 표현 변화에 가장 민감함을 확인. 다만 이 층을 패칭하면 임상적으로 타당한 활력징후 차이도 함께 되돌아가므로, 어떤 스티어링 수정이든 이 차이를 보존하는지로 평가해야 함. 이 포스터는 Ajou SOFTCON 2026-2에서 ==2등상== 수상.',
        },
      },
    ],
  },
  {
    id: 'stillyours',
    title: {
      en: 'StillYours: Confidential GPU Training for Hospital Data',
      ko: 'StillYours: 병원 데이터용 기밀 GPU 학습',
    },
    meta: same('Confidential Computing, RMIA'),
    period: { en: 'Oct. 2026', ko: '2026.10' },
    image: 'stillyours',
    bullets: [
      {
        text: {
          en: '==3rd place, 2026 Medical AI Startup Competition==; **team lead and presenter** (team of 3). Owned the security architecture, attestation-gated key release, and patient-level export audit for a service that lets hospitals train models on external GPUs without exposing data to the cloud operator.',
          ko: '==2026 의료 AI 창업 경진대회 3위==, **팀장 겸 발표자**(3인 팀). 병원이 클라우드 운영자에게 데이터를 노출하지 않고 외부 GPU로 모델을 학습할 수 있는 서비스에서 보안 아키텍처, 증명 확인 후 키 발급, 환자 단위 반출 감사를 담당.',
        },
      },
      {
        text: {
          en: 'Designed a **five-layer pipeline**: in-hospital pseudonymization (OCR redaction of burned-in PHI, _k_-anonymity suppression) → ciphertext-only cloud storage (AES-256-GCM) → keys released from a hospital HSM only after two independent verifiers check remote attestation (SEV-SNP / TDX, H100 confidential-computing mode) → results returned encrypted to the hospital (HPKE, ML-KEM-768 + X25519) → export audit and signed audit log. The demo ran on mock attestation without confidential-computing hardware, disclosed on stage.',
          ko: '**5계층 파이프라인** 설계: 병원 내 가명처리(영상에 박힌 PHI를 OCR로 가림, _k_-익명성 억제) → 암호문만 저장하는 클라우드 스토리지(AES-256-GCM) → 독립 검증자 둘이 원격 증명(SEV-SNP / TDX, H100 기밀 컴퓨팅 모드)을 확인한 뒤에만 병원 HSM에서 키 발급 → 결과를 암호화해 병원으로 반환(HPKE, ML-KEM-768 + X25519) → 반출 감사와 서명된 감사 로그. 데모는 기밀 컴퓨팅 하드웨어 없이 모의 증명으로 진행했고 발표 중에 이를 밝힘.',
        },
      },
      {
        text: {
          en: 'On 7,963 chest X-rays, weights trained through this path were ==bit-identical to in-hospital training== in all 7 runs across 4 training orders (same H100, non-confidential mode). End to end, a ~1-min job took 109.0 s vs. 61.8 s; the 33.6 s security setup runs once per job regardless of training length.',
          ko: '흉부 X선 7,963장에서 이 경로로 학습한 가중치가 4가지 학습 순서, 7회 실행 모두에서 ==병원 내 학습과 비트 단위로 동일==(같은 H100, 비기밀 모드). 약 1분짜리 작업의 전체 소요 시간은 109.0초 대 61.8초이며 33.6초의 보안 설정은 학습 길이와 상관없이 작업당 한 번 실행.',
        },
      },
      {
        text: {
          en: '**Pre-registered, patient-level membership-inference audit** (RMIA; each patient scored by the maximum over their images) flagged a deliberately overfit positive control in all 7 runs (latest: 11.72% of training patients identified, lower bound 10.55% > 3% threshold); the mitigated recipe came out _inconclusive_ (false-positive upper bound 2.14% vs. a 2% allowance with 2,000 test non-members) and was reported as such, with no rule changed after seeing results.',
          ko: '**사전 등록한 환자 단위 멤버십 추론 감사**(RMIA, 환자별 이미지 최댓값으로 점수화)가 의도적으로 과적합시킨 양성 대조군을 7회 모두 탐지(최근 실행: 학습 환자의 11.72% 식별, 하한 10.55% > 임계값 3%). 완화한 레시피는 _판정 불가_(테스트 비멤버 2,000명 기준 위양성 상한 2.14% 대 허용치 2%)로 나왔고 결과를 본 뒤 규칙을 바꾸지 않고 그대로 보고.',
        },
      },
      {
        text: {
          en: 'Every run auto-generates an evidence template for the data review board (attestation record, key-release log, export-audit result, signed audit log); detected all 3 log-tampering attempts and 21/21 planted canaries; 26 of 30 MITRE ATT&CK / ATLAS attack simulations showed the expected rejection or detection.',
          ko: '실행마다 데이터심의위원회용 증빙 템플릿(증명 기록, 키 발급 로그, 반출 감사 결과, 서명된 감사 로그)을 자동 생성. 로그 변조 시도 3건과 심어 둔 카나리 21/21을 모두 탐지했고 MITRE ATT&CK / ATLAS 공격 시뮬레이션 30건 중 26건에서 예상한 거부 또는 탐지를 확인.',
        },
      },
    ],
  },
  {
    id: 'ha-guard',
    title: {
      en: 'HA-Guard: Early Warning for Hospital-Acquired Conditions',
      ko: 'HA-Guard: 병원 획득 질환 조기 경보',
    },
    meta: same('OMOP CDM, Snowflake, HERO platform'),
    period: { en: 'Aug. 2026 – Oct. 2026', ko: '2026.08 – 2026.10' },
    image: 'ha-guard',
    bullets: [
      {
        text: {
          en: 'HERO Challenge! 2026 Medical Data Utilization Competition (4th H-iDEA), Hallym University Medical Center Big Data Center; **tech lead** in a team of 4.',
          ko: 'HERO Challenge! 2026 의료데이터 활용 경진대회(제4회 H-iDEA), 한림대학교의료원 빅데이터센터. 4인 팀 **테크 리드**.',
        },
      },
      {
        text: {
          en: 'Built a framework for in-hospital adverse events defined by guideline laboratory criteria (acute kidney injury per KDIGO, hyponatremia, hypoglycemia per ADA, hyperkalemia) on OMOP CDM records **inside the hospital’s secure analysis platform**, where raw data may not leave the platform or reach external LLM APIs.',
          ko: '**병원의 보안 분석 플랫폼 안에서** OMOP CDM 기록으로 원내 이상사건 프레임워크를 구축. 이상사건은 가이드라인 검사 기준으로 정의(KDIGO 기준 급성 신손상, 저나트륨혈증, ADA 기준 저혈당, 고칼륨혈증). 이 플랫폼에서는 원자료가 밖으로 나가거나 외부 LLM API로 전송될 수 없음.',
        },
      },
      {
        text: {
          en: 'Four modules: 24-hour early warning updated every 6 hours, attribution to modifiable drug and procedure exposures, simulation of creatinine trajectories when a contributing drug is stopped, and measurement of the time from an abnormal result to clinical response, framed around system gaps rather than individual clinicians.',
          ko: '4개 모듈: 6시간마다 갱신되는 24시간 조기 경보, 조정 가능한 약물·시술 노출로 원인 귀속, 기여 약물 중단 시 크레아티닌 추이 시뮬레이션, 이상 결과에서 임상 대응까지 걸린 시간 측정. 개별 의료진이 아닌 시스템의 빈틈을 중심으로 구성.',
        },
      },
    ],
  },
  {
    id: 'osteoporosis',
    title: {
      en: 'Opportunistic Osteoporosis Screening from Dental Panoramic X-rays',
      ko: '치과 파노라마 X선 기반 기회적 골다공증 선별',
    },
    meta: same('CNN, ViT, U-Net'),
    period: { en: 'Mar. 2026 – Present', ko: '2026.03 – 현재' },
    image: 'osteoporosis',
    bullets: [
      {
        text: {
          en: 'Capstone project on a real-world ==Ajou University Hospital cohort of ~30,000 patients== (after age and prior-surgery exclusions), linking dental panoramic radiographs with X-rays and femur and spine DXA reports; went through **IRB review and data review board (DRB) approval**, the governance path every hospital AI project must clear before a model is trained.',
          ko: '실제 ==아주대학교병원 환자 약 3만 명 코호트==(연령·수술 이력 제외 후)로 치과 파노라마 방사선 사진을 X선, 대퇴골·척추 DXA 판독과 연결한 캡스톤 프로젝트. **IRB 심의와 데이터심의위원회(DRB) 승인**을 거침. 모든 병원 AI 과제가 모델을 학습하기 전에 통과해야 하는 거버넌스 절차.',
        },
      },
      {
        text: {
          en: 'Anatomy-informed model that localizes the bilateral mandibular cortex, mental-foramen region, and mandibular angle, fuses these regional features with global image features, and segments the mandible with a U-Net; a V1–V6 ablation design isolates what each anatomical component adds.',
          ko: '해부학 정보를 반영한 모델: 양측 하악 피질, 이공 부위, 하악각의 위치를 찾고 이 영역 특징을 전체 이미지 특징과 융합하며 U-Net으로 하악골을 분할. V1–V6 ablation 설계로 각 해부학 요소가 더하는 효과를 분리.',
        },
      },
      {
        text: {
          en: '==External validation completed== (results not yet public); now developing the model toward use in the clinical workflow, so that osteoporosis risk can be flagged from panoramic radiographs already taken at routine dental visits, without extra imaging, radiation, or cost for the patient.',
          ko: '==외부 검증 완료==(결과는 아직 비공개). 현재 임상 워크플로 적용을 목표로 모델을 개발 중이며 정기 치과 진료에서 이미 찍은 파노라마 방사선 사진으로 환자의 추가 촬영·방사선·비용 없이 골다공증 위험을 표시하는 것이 목적.',
        },
      },
    ],
  },
  {
    id: 'llm-router',
    title: { en: 'Budget-Constrained LLM Router', ko: '예산 제약 LLM 라우터' },
    meta: same('Python, ONNX Runtime, Docker'),
    period: { en: 'Jul. 2026 – Sep. 2026', ko: '2026.07 – 2026.09' },
    image: 'llm-router',
    links: [{ label: 'GitHub', href: `${GH}/ossp-2026-llm-router-challenge` }],
    bullets: [
      {
        text: {
          en: 'SK Telecom Efficient LLM Routing Challenge, 2026 Open Source Software Developer Contest; **development lead** in a team of 2, owned design and implementation.',
          ko: '2026 공개SW 개발자대회 SK텔레콤 Efficient LLM Routing Challenge. 2인 팀 **개발 리드**로 설계와 구현을 담당.',
        },
      },
      {
        text: {
          en: 'Showed that the organizer’s reference router (public score 0.695) **exceeds the budget in 39–49% of resampled batches**, where any overrun zeroes the tier, for an expected score of only 0.399. Reframed routing as maximizing _score × P(budget pass)_ with ridge-regression quality/cost prediction, a conservative cost upper bound, and a batch-level Lagrangian budget penalty.',
          ko: '주최 측 기준 라우터(공개 점수 0.695)가 **재표본 배치의 39–49%에서 예산을 초과**함을 보임. 한 번이라도 초과하면 해당 티어가 0점이 되므로 기대 점수는 0.399에 그침. 라우팅을 _점수 × P(예산 통과)_ 최대화 문제로 재정의하고 릿지 회귀 품질·비용 예측, 보수적 비용 상한, 배치 단위 라그랑주 예산 페널티를 적용.',
        },
      },
      {
        text: {
          en: '==Raised the expected score to 0.678== (vs. 0.619 without routing) at a budget pass rate ≥0.999 in every tier (internal 20,000-run bootstrap), while keeping the cheapest model at 71–82% of calls.',
          ko: '모든 티어에서 예산 통과율 ≥0.999(내부 부트스트랩 20,000회)를 지키며 ==기대 점수를 0.678로 향상==(라우팅 없이 0.619). 가장 저렴한 모델의 호출 비중은 71–82%로 유지.',
        },
      },
      {
        text: {
          en: 'A more accurate cost predictor initially _lowered_ the expected score by 0.014 because the safety factor had been silently compensating for underestimation; re-calibrating predictor and budget policy jointly turned it into a +0.0031 gain.',
          ko: '더 정확한 비용 예측기를 쓰자 처음에는 기대 점수가 0.014 _떨어짐_. 안전 계수가 과소추정을 드러나지 않게 보정하고 있었기 때문. 예측기와 예산 정책을 함께 재보정하자 +0.0031 개선으로 바뀜.',
        },
      },
      {
        text: {
          en: 'Packaged an offline, deterministic linux/arm64 image (261 MB, int8 ONNX embedding) that runs in **20.4 s of a 90 s budget** on 2 CPU / 2 GB, with identical choices under shuffled order and IDs (880/880); 100+ logged experiments with separate selection and confirmation splits.',
          ko: '오프라인·결정론적 linux/arm64 이미지(261 MB, int8 ONNX 임베딩)로 패키징. 2 CPU / 2 GB에서 **90초 예산 중 20.4초**에 실행되며 순서와 ID를 섞어도 선택이 동일(880/880). 선택용·확인용 분할을 따로 둔 실험 100회 이상 기록.',
        },
      },
    ],
  },
  {
    id: 'dart-agent',
    title: { en: 'Disclosure Analyst: DART Filing QA Agent', ko: 'Disclosure Analyst: DART 공시 QA 에이전트' },
    meta: same('FastAPI, HyperCLOVA X'),
    period: { en: 'Aug. 2026 – Sep. 2026', ko: '2026.08 – 2026.09' },
    image: 'dart-agent',
    bullets: [
      {
        text: {
          en: '10th Mirae Asset Securities AI Festival, Track 3 (Disclosure Agent); team of 2, **owned agent implementation, operations, and golden-set evaluation**.',
          ko: '제10회 미래에셋증권 AI 페스티벌 트랙 3(공시 에이전트). 2인 팀에서 **에이전트 구현, 운영, 골든셋 평가를 담당**.',
        },
      },
      {
        text: {
          en: 'Correction filings made up 23.9% of the 4,204-document corpus, so keyword retrieval surfaced stale values; built a **revision-chain model** linking 1,001 corrections into 794 chains and a resolver that separates a field’s last asserted value from event status, so a terminated contract’s amount is never shown as current.',
          ko: '공시 4,204건 코퍼스의 23.9%가 정정 공시라 키워드 검색이 오래된 값을 가져옴. 정정 1,001건을 794개 체인으로 잇는 **정정 체인 모델**과, 필드의 마지막 기재값을 이벤트 상태와 분리하는 리졸버를 구축해 해지된 계약 금액이 현재 값으로 표시되지 않게 함.',
        },
      },
      {
        text: {
          en: 'Confined the LLM to writing claims from a verified evidence packet: company ID, retrieval plan, and all arithmetic (Decimal-only) decided by code; a verifier checks each claim’s value, evidence, tense, and policy; **at most 2 LLM calls per question**, with a 0-call fallback.',
          ko: 'LLM의 역할을 검증된 근거 묶음으로 주장을 작성하는 일로 한정. 회사 ID, 검색 계획, 모든 산술(Decimal 전용)은 코드가 결정하고 검증기가 각 주장의 값·근거·시제·정책을 확인. **질문당 LLM 호출 최대 2회**, 호출 0회 폴백 포함.',
        },
      },
      {
        text: {
          en: 'Authored the closed golden set by checking each item against the original filing (unit, consolidated vs. separate, pre/post-correction); corpus-only mode with deny-all egress; submission frozen by commit SHA, image digest, and corpus checksum.',
          ko: '항목마다 원 공시와 대조(단위, 연결/별도, 정정 전후)해 비공개 골든셋 작성. 외부 송신을 모두 차단한 코퍼스 전용 모드. 제출물은 커밋 SHA, 이미지 다이제스트, 코퍼스 체크섬으로 고정.',
        },
      },
    ],
  },
  {
    id: 'target-safe',
    title: { en: 'Target-SAFE: Evidence-Gated Lead Triage', ko: 'Target-SAFE: 근거 게이트 기반 선도물질 분류' },
    meta: same('RDKit, scikit-learn, FastAPI'),
    period: { en: 'Jun. 2026 – Sep. 2026', ko: '2026.06 – 2026.09' },
    image: 'target-safe',
    links: [{ label: 'GitHub', href: `${GH}/targetsafe` }],
    bullets: [
      {
        text: {
          en: '4th JUMP AI Agentic Drug Challenge (KHIDI / Ministry of Health and Welfare); **development lead** and implementation owner in a team of 2; target: EGFR-mutant non-small-cell lung cancer.',
          ko: '제4회 JUMP AI 에이전틱 신약 챌린지(한국보건산업진흥원 / 보건복지부). 2인 팀 **개발 리드**이자 구현 담당. 타깃: EGFR 변이 비소세포폐암.',
        },
      },
      {
        text: {
          en: 'Designed a **multi-agent state-machine workflow** (Planner, Evidence, Property, QSAR, Applicability-Domain, Critic, Redesign) that triages 50–100 candidates into Go / Hold / No-Go with reasons and next validation steps instead of a single opaque score.',
          ko: '**멀티 에이전트 상태 머신 워크플로**(Planner, Evidence, Property, QSAR, Applicability-Domain, Critic, Redesign) 설계. 후보 50–100개를 불투명한 단일 점수 대신 Go / Hold / No-Go로 분류하고 이유와 다음 검증 단계를 함께 제시.',
        },
      },
      {
        text: {
          en: 'Random-forest QSAR with bootstrap-ensemble uncertainty, applicability domain from Morgan-fingerprint nearest-neighbor similarity, and Murcko scaffold-split validation; a Critic agent blocks Go for out-of-domain or high-uncertainty candidates regardless of mean prediction.',
          ko: '부트스트랩 앙상블 불확실성을 갖춘 랜덤 포레스트 QSAR, Morgan 핑거프린트 최근접 이웃 유사도 기반 적용 영역, Murcko 스캐폴드 분할 검증. Critic 에이전트는 평균 예측과 상관없이 영역 밖이거나 불확실성이 큰 후보의 Go를 차단.',
        },
      },
    ],
  },
  {
    id: 'couponkok',
    title: { en: 'CouponKok: AI Benefit Recommendation', ko: 'CouponKok: AI 혜택 추천' },
    meta: same('GCP Cloud Run, Google ADK, MCP'),
    period: { en: 'Jul. 2026 – Aug. 2026', ko: '2026.07 – 2026.08' },
    image: 'couponkok',
    links: [{ label: 'GitHub', href: `${GH}/CouponKok` }],
    bullets: [
      {
        text: {
          en: 'Ajou University PBL (practical AI development course); **tech lead** and presenter in a team of 5, led architecture and development.',
          ko: '아주대학교 PBL(실전 AI 개발 과목). 5인 팀 **테크 리드** 겸 발표자로 아키텍처와 개발을 이끔.',
        },
      },
      {
        text: {
          en: 'Set the rule **_“AI explains, never calculates”_**: ADK multi-agent orchestration with a deterministic calculator tool exposed over MCP as the sole source of amounts; passed 14/14 privacy red-team scenarios (masking, de-identification).',
          ko: '**_“AI는 설명하되 계산은 하지 않는다”_** 규칙 수립: MCP로 노출한 결정론적 계산기 도구를 금액의 유일한 출처로 둔 ADK 멀티 에이전트 오케스트레이션. 개인정보 레드팀 시나리오 14/14 통과(마스킹, 비식별화).',
        },
      },
      {
        text: {
          en: 'Three Cloud Run services (API / MCP / ADK) with CI/CD and automated rollback, least-privilege IAM, and scale-to-zero; two-tier cache (in-memory + Firestore, 10-min TTL) for a rate-limited public-data API; SHA-256 prompt manifest that blocks boot on mismatch.',
          ko: 'Cloud Run 서비스 3개(API / MCP / ADK): CI/CD와 자동 롤백, 최소 권한 IAM, scale-to-zero. 호출 제한이 있는 공공데이터 API용 2단 캐시(인메모리 + Firestore, TTL 10분). 불일치 시 부팅을 막는 SHA-256 프롬프트 매니페스트.',
        },
      },
    ],
  },
  {
    id: 'onguard',
    title: { en: 'OnGuard: Real-Time Scam Detection', ko: 'OnGuard: 실시간 스캠 탐지' },
    meta: same('Kotlin, Jetpack Compose, Gemma'),
    period: { en: 'Jan. 2026 – Feb. 2026', ko: '2026.01 – 2026.02' },
    image: 'onguard',
    links: [
      { label: 'GitHub', href: `${GH}/OnGuard` },
      { label: 'DACON', href: 'https://dacon.io/en/competitions/official/236666/overview/description' },
    ],
    bullets: [
      {
        text: {
          en: 'DACON anti-phishing service contest. Android app that reads chat text across 17 messengers through an AccessibilityService and raises an overlay warning (Clean Architecture with Hilt, Room, WorkManager).',
          ko: 'DACON 피싱 방지 서비스 경진대회. AccessibilityService로 메신저 17종의 대화 텍스트를 읽고 오버레이 경고를 띄우는 Android 앱(Hilt, Room, WorkManager 기반 클린 아키텍처).',
        },
      },
      {
        text: {
          en: 'Hybrid detection: hits in authoritative databases (phishing URLs, scam numbers, fraud accounts) and high-confidence rule patterns are decided by rules alone; only the ambiguous band reaches an LLM (**on-device MediaPipe Gemma** or Gemini 2.5 Flash) behind a three-stage fallback, so detection never depends on the model being reachable.',
          ko: '하이브리드 탐지: 공신력 있는 DB(피싱 URL, 사기 번호, 사기 계좌) 일치 항목과 고신뢰 규칙 패턴은 규칙만으로 판정. 애매한 구간만 3단계 폴백 뒤에 둔 LLM(**온디바이스 MediaPipe Gemma** 또는 Gemini 2.5 Flash)으로 보내므로, 탐지가 모델 연결 여부에 의존하지 않음.',
        },
      },
      {
        text: {
          en: '12-pattern PII masker applied to payloads and rule-engine reason strings before data leaves the device; 101 unit tests including explicit false-positive cases.',
          ko: '데이터가 기기 밖으로 나가기 전 페이로드와 규칙 엔진의 사유 문자열에 12개 패턴 PII 마스커 적용. 명시적 오탐 사례를 포함한 단위 테스트 101개.',
        },
      },
    ],
  },
  {
    id: 'signup',
    title: { en: 'SignUP: Sign Language Education Platform', ko: 'SignUP: 수어 교육 플랫폼' },
    meta: same('PyTorch, MediaPipe, FastAPI'),
    period: { en: 'Sep. 2025 – Nov. 2025', ko: '2025.09 – 2025.11' },
    image: 'signup',
    links: [
      { label: 'GitHub', href: `${GH}/SignUP` },
      { label: 'Notion', href: 'https://www.notion.so/2025-1-Google-AI-338584d7a025808982e4db92645cbb3f' },
    ],
    bullets: [
      {
        text: {
          en: '==Excellence Award (3rd place)==, Google–Ajou University AI Convergence Capstone Design Contest; designed the recognition pipeline and built the real-time backend.',
          ko: '구글–아주대학교 AI 융합 캡스톤디자인 경진대회 ==우수상(3위)==. 인식 파이프라인을 설계하고 실시간 백엔드를 구축.',
        },
      },
      {
        text: {
          en: 'MediaPipe Holistic landmarks → torso-canonicalized 152-dim features → GRU encoder with length-masked attention pooling (16 model sets, 76 signs and 6 sentences); WebSocket streaming accepts a word only when 3 of the last 5 predictions clear the threshold.',
          ko: 'MediaPipe Holistic 랜드마크 → 몸통 기준 정규화 152차원 특징 → 길이 마스킹 어텐션 풀링 GRU 인코더(모델 세트 16개, 수어 76개와 문장 6개). WebSocket 스트리밍은 최근 예측 5개 중 3개가 임계값을 넘을 때만 단어를 확정.',
        },
      },
      {
        text: {
          en: 'Calibrated outputs with temperature scaling and per-word thresholds set for a target precision (**ECE 0.0011–0.019** across models); proficiency levels require both a probability threshold and a top-1/top-2 margin; occlusion-based feature-group importance turned into natural-language feedback.',
          ko: '온도 스케일링과 목표 정밀도에 맞춘 단어별 임계값으로 출력을 보정(모델별 **ECE 0.0011–0.019**). 숙련도 등급은 확률 임계값과 top-1/top-2 차이를 모두 요구. 가림 기반 특징 그룹 중요도는 자연어 피드백으로 변환.',
        },
      },
      {
        text: {
          en: 'FastAPI + MySQL backend with 29 REST and 3 WebSocket endpoints, JWT / Google OAuth, and per-route rate limiting; GitHub Actions CI with a 70% coverage gate.',
          ko: 'REST 29개와 WebSocket 3개 엔드포인트, JWT / Google OAuth, 라우트별 호출 제한을 갖춘 FastAPI + MySQL 백엔드. 커버리지 70% 게이트를 둔 GitHub Actions CI.',
        },
      },
    ],
  },
  {
    id: 'marl',
    title: { en: 'Pursuit–Evasion Multi-Agent RL', ko: '추격–회피 멀티 에이전트 강화학습' },
    meta: same('Unity ML-Agents, PPO'),
    period: { en: 'Mar. 2026 – Jun. 2026', ko: '2026.03 – 2026.06' },
    image: 'marl',
    links: [{ label: 'GitHub', href: `${GH}/IIT_DroneLearning` }],
    bullets: [
      {
        text: {
          en: 'Team of 4 (Unity digital twin ↔ Python PPO); owned the evader agent, the training/evaluation pipeline, the path-planning benchmark, and the cross-team interface contract (observation/action spec, version lock, amendment log).',
          ko: '4인 팀(Unity 디지털 트윈 ↔ Python PPO). 회피 에이전트, 학습·평가 파이프라인, 경로 계획 벤치마크, 팀 간 인터페이스 계약(관측/행동 명세, 버전 고정, 변경 기록)을 담당.',
        },
      },
      {
        text: {
          en: 'Replaced a persistent occlusion reward that produced a spin-in-place local optimum with a one-shot line-of-sight-break bonus; on a fixed 50-episode evaluation the policy reached **100% survival and 68% goal-reach** with 0% capture.',
          ko: '지속형 가림 보상이 제자리에서 맴도는 국소 최적을 만들어 1회성 시야 차단 보너스로 교체. 고정된 50 에피소드 평가에서 정책이 포획 0%로 **생존 100%, 목표 도달 68%** 달성.',
        },
      },
      {
        text: {
          en: 'Benchmarked 8 path planners (A*, Dijkstra, Theta*, RRT*, and others) over 120 trials on a 500×500 city grid; adopted Theta* for path quality with A*-Octile (81 ms, 100% success) as the real-time fallback.',
          ko: '500×500 도시 격자에서 경로 계획기 8종(A*, Dijkstra, Theta*, RRT* 등)을 120회 비교. 경로 품질은 Theta*, 실시간 폴백은 A*-Octile(81ms, 성공률 100%)로 채택.',
        },
      },
    ],
  },
  {
    id: 'mars-notes',
    title: { en: 'Medical Note Generation (MARS Challenge)', ko: '의무기록 생성 (MARS 챌린지)' },
    meta: same('RAG, LangChain, MIMIC-III'),
    period: { en: 'Sep. 2025 – Oct. 2025', ko: '2025.09 – 2025.10' },
    image: 'mars-notes',
    links: [{ label: 'GitHub', href: `${GH}/MARSDatathon` }],
    bullets: [
      {
        text: {
          en: '**Ranked 2nd in the preliminary round** and advanced to the MARS Datathon finals; ==raised RAG recall from 62% to 81%== with scispaCy NER, UMLS normalization, and FAISS + Elasticsearch retrieval, and reduced hallucination via structured event extraction and automated clinical metrics.',
          ko: '**예선 2위**로 MARS 데이터톤 결선 진출. scispaCy NER, UMLS 정규화, FAISS + Elasticsearch 검색으로 ==RAG 재현율을 62%에서 81%로 향상==하고 구조화된 사건 추출과 자동 임상 지표로 환각을 줄임.',
        },
      },
    ],
  },
]

export const otherProjects: Entry[] = [
  {
    id: 'khuthon',
    title: { en: 'Performing-Arts Curation Platform', ko: '공연 예술 큐레이션 플랫폼' },
    period: { en: 'May 2026', ko: '2026.05' },
    links: [{ label: 'GitHub', href: `${GH}/Khuthon2026` }],
    bullets: [
      {
        text: {
          en: 'Khuthon 2026, as **Ajou University’s representative team**: offloaded embedding inference to a standalone FastAPI + Sentence-Transformers server for a serverless Next.js app; streamed Claude Haiku parsing over SSE (time-to-first-token under 200 ms).',
          ko: 'Khuthon 2026 **아주대학교 대표팀**. 서버리스 Next.js 앱의 임베딩 추론을 독립 FastAPI + Sentence-Transformers 서버로 분리하고 Claude Haiku 파싱을 SSE로 스트리밍(첫 토큰까지 200ms 미만).',
        },
      },
    ],
  },
  {
    id: 'talkincoffee',
    title: same('TalkinCoffee'),
    period: { en: 'Oct. 2025 – Aug. 2026', ko: '2025.10 – 2026.08' },
    bullets: [
      {
        text: {
          en: 'Flutter app for brewing-recipe logging and roastery bean trading, with streamed Gemini-based recipe refinement.',
          ko: '브루잉 레시피 기록과 로스터리 원두 거래용 Flutter 앱. Gemini 기반 레시피 다듬기를 스트리밍으로 제공.',
        },
      },
    ],
  },
]

export const skills: { label: L; items: string }[] = [
  { label: { en: 'Languages', ko: '언어' }, items: 'Python, TypeScript/JavaScript, Kotlin, C#, Dart, SQL' },
  {
    label: { en: 'LLM & Agents', ko: 'LLM & 에이전트' },
    items:
      'tool use / MCP, multi-agent orchestration (Google ADK), RAG (BM25, FAISS, Elasticsearch), evaluation harnesses (golden sets, LLM-as-judge, logit-based), red-teaming; HyperCLOVA X, Claude, Gemini, OpenAI APIs',
  },
  {
    label: { en: 'LLM Inference & Serving', ko: 'LLM 추론 & 서빙' },
    items:
      'vLLM (offline and OpenAI-compatible serving); speculative decoding (draft model, EAGLE-3), AWQ quantization, prefix caching, batch-invariant inference; batch / serverless LLM APIs (prompt caching, rate limits, cost caps); ONNX Runtime (int8); NVIDIA A100 / H100',
  },
  {
    label: same('ML'),
    items:
      'PyTorch, scikit-learn, ONNX Runtime (int8), Sentence-Transformers, RDKit, MediaPipe, Unity ML-Agents (PPO); calibration, bootstrap statistics, membership-inference auditing',
  },
  {
    label: { en: 'Backend & Cloud', ko: '백엔드 & 클라우드' },
    items:
      'FastAPI, WebSocket, Next.js, Docker / buildx (arm64), GitHub Actions CI/CD, GCP (Cloud Run, Firestore, Vertex AI, IAM, Cloud Logging), SQLite / MySQL',
  },
  {
    label: { en: 'Mobile', ko: '모바일' },
    items: 'Android (Kotlin, Jetpack Compose, Hilt, Room, WorkManager, AccessibilityService), Flutter',
  },
]

export const publications: { tag: string; text: L; links: Link[] }[] = [
  {
    tag: 'P1',
    text: same(
      '**Lee, J. W.**, Banerjee, A., & Lee, Y. C. (2026). Accessed, never disclosed: Silent access to protected health information by medical artificial intelligence agents. _arXiv preprint_ arXiv:2611.02319.',
    ),
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2611.02319' },
      { label: 'Code', href: `${GH}/Accessed_Never_Disclosed` },
    ],
  },
  {
    tag: 'C1',
    text: same(
      '**Lee, J. W.** (2026). _Same patient, different triage: One word in a triage definition changes an LLM’s decision_ [Poster presentation, in Korean; 2nd prize]. Ajou SOFTCON 2026-2, Self-Directed Research track, Ajou University, Suwon, Korea.',
    ),
    links: [],
  },
]

export const awards: Award[] = [
  {
    title: { en: '2nd Prize, Ajou SOFTCON 2026-2', ko: 'Ajou SOFTCON 2026-2 2등상' },
    detail: {
      en: 'Self-Directed Research track, Ajou University (poster: Same Patient, Different Triage)',
      ko: '자기주도연구 부문, 아주대학교 (포스터: Same Patient, Different Triage)',
    },
    date: { en: 'Fall 2026', ko: '2026 2학기' },
  },
  {
    title: { en: '3rd Place, 2026 Medical AI Startup Competition', ko: '2026 의료 AI 창업 경진대회 3위' },
    detail: {
      en: 'R&E Initiative for Artificial Intelligence in Medicine, Ajou University (StillYours; team lead)',
      ko: '아주대학교 의료인공지능 R&E 이니셔티브 (StillYours, 팀장)',
    },
    date: { en: 'Oct. 2026', ko: '2026.10' },
  },
  {
    title: { en: 'Encouragement Award', ko: '장려상' },
    detail: {
      en: 'Summer 2026 Mogakso team software study program, SW-Centered University Project, Ajou University',
      ko: '2026 하계 모각소 팀 소프트웨어 스터디 프로그램, 아주대학교 SW중심대학사업',
    },
    date: { en: 'Summer 2026', ko: '2026 여름' },
  },
  {
    title: { en: 'Ajou University Representative Team', ko: '아주대학교 대표팀' },
    detail: {
      en: 'Khuthon 2026 hackathon (selected through internal university screening)',
      ko: 'Khuthon 2026 해커톤 (교내 선발)',
    },
    date: { en: 'May 2026', ko: '2026.05' },
  },
  {
    title: { en: 'Grand Prize (1st place)', ko: '대상 (1위)' },
    detail: {
      en: 'Winter 2025 Mogakso team software study program, SW-Centered University Project, Ajou University',
      ko: '2025 동계 모각소 팀 소프트웨어 스터디 프로그램, 아주대학교 SW중심대학사업',
    },
    date: { en: 'Winter 2025', ko: '2025 겨울' },
  },
  {
    title: { en: 'Excellence Award (3rd place)', ko: '우수상 (3위)' },
    detail: {
      en: 'Google–Ajou University AI Convergence Capstone Design Contest (SignUP)',
      ko: '구글–아주대학교 AI 융합 캡스톤디자인 경진대회 (SignUP)',
    },
    date: same('2025'),
  },
  {
    title: { en: 'Finalist (2nd in preliminary round)', ko: '결선 진출 (예선 2위)' },
    detail: {
      en: 'MARS Datathon, medical note generation from MIMIC-III',
      ko: 'MARS 데이터톤, MIMIC-III 기반 의무기록 생성',
    },
    date: same('2025'),
  },
  {
    title: { en: 'Excellence Scholarship', ko: '우수 장학금' },
    detail: {
      en: 'Practical AI Development I & II (top performers), Ajou University',
      ko: '실전 AI 개발 I·II (우수 수강생), 아주대학교',
    },
    date: { en: 'Fall 2026', ko: '2026 2학기' },
  },
  {
    title: { en: 'Silsagusi Scholarship', ko: '실사구시 장학금' },
    detail: {
      en: 'Paran Semester (student-designed project semester), Ajou University',
      ko: '파란학기제 (학생 설계 프로젝트 학기), 아주대학교',
    },
    date: { en: 'Spring 2026', ko: '2026 1학기' },
  },
  {
    title: { en: 'Dean’s Recommendation Scholarship', ko: '학장 추천 장학금' },
    detail: { en: 'IT overseas training program, Ajou University', ko: 'IT 해외연수 프로그램, 아주대학교' },
    date: { en: 'Spring 2026', ko: '2026 1학기' },
  },
]

export const education: Entry = {
  id: 'ajou',
  title: { en: 'Ajou University', ko: '아주대학교' },
  sub: { en: 'B.S. in Software and Computer Engineering', ko: '소프트웨어학과 학사' },
  period: { en: 'Mar. 2022 – Aug. 2027 (Expected)', ko: '2022.03 – 2027.08 (예정)' },
  place: { en: 'Suwon, Korea', ko: '수원' },
  bullets: [
    {
      text: {
        en: 'Micro Degree in Medical Artificial Intelligence, Sep. 2025 – Aug. 2027 (Expected)',
        ko: '의료인공지능 마이크로디그리, 2025.09 – 2027.08 (예정)',
      },
    },
    {
      text: {
        en: 'Micro Degree in Artificial Intelligence Professional, Sep. 2026 – Aug. 2027 (Expected)',
        ko: '인공지능 전문가 마이크로디그리, 2026.09 – 2027.08 (예정)',
      },
    },
  ],
}

export const training: Entry = {
  id: 'inference',
  title: {
    en: 'Inference Engineering Study (certificate of completion)',
    ko: '추론 엔지니어링 스터디 (수료)',
  },
  sub: { en: 'Startup Support Foundation, Ajou University', ko: '아주대학교 창업지원재단' },
  period: { en: 'Sep. 2026 – Dec. 2026', ko: '2026.09 – 2026.12' },
  place: { en: 'Suwon, Korea', ko: '수원' },
  bullets: [
    {
      lead: { en: 'Speculative decoding.', ko: '추측 디코딩.' },
      text: {
        en: 'With vLLM on an NVIDIA A100, a Qwen3-0.6B draft model for a Qwen3-8B target gave a ==1.67× speed-up at batch 1== (time per output token 34.6→20.4 ms) and 1.32× throughput at batch 64 (959→1,267 tok/s), with output **token-identical** to target-only greedy decoding (500/500).',
        ko: 'NVIDIA A100에서 vLLM으로 Qwen3-8B 타깃에 Qwen3-0.6B 드래프트 모델을 붙여 ==배치 1에서 1.67배 가속==(출력 토큰당 시간 34.6→20.4ms), 배치 64에서 처리량 1.32배(959→1,267 tok/s). 출력은 타깃 단독 그리디 디코딩과 **토큰 단위로 동일**(500/500).',
      },
    },
    {
      lead: { en: 'Applied in research.', ko: '연구 적용.' },
      text: {
        en: 'Served **16 open-weight LLMs** (13.6–61.0 GiB of weights) on single A100 / H100 GPUs with vLLM, and quantified the cost of reproducibility: disabling batch-invariant inference was 1.64× faster but matched the reference tokens in only 8/200 sequences; AWQ 4-bit quantization cut Qwen3-32B weights from 61.0 to 18.1 GiB, and prefix caching reached a 92–95% hit rate on prefill-heavy agent workloads (input:output 37–99:1).',
        ko: '단일 A100 / H100 GPU에서 vLLM으로 **오픈 웨이트 LLM 16종**(가중치 13.6–61.0 GiB)을 서빙하고 재현성 비용을 측정: 배치 불변 추론을 끄면 1.64배 빠르지만 기준 토큰과 일치한 시퀀스는 8/200뿐. AWQ 4비트 양자화로 Qwen3-32B 가중치를 61.0에서 18.1 GiB로 줄였고 프리필 비중이 큰 에이전트 워크로드(입력:출력 37–99:1)에서 프리픽스 캐싱 적중률 92–95% 달성.',
      },
    },
  ],
}

export const leadership: Entry[] = [
  {
    id: 'council',
    title: { en: 'Administrative Director', ko: '행정국장' },
    sub: {
      en: 'Student Representative Council, Ajou University',
      ko: '아주대학교 학생 대표 기구 (Student Representative Council)',
    },
    period: { en: 'Sep. 2025 – Feb. 2027', ko: '2025.09 – 2027.02' },
    bullets: [
      {
        text: {
          en: '**Led audits of every student body subject to audit** across the university and reported discrepancies to the administration with corrective recommendations.',
          ko: '교내 **감사 대상인 모든 학생 기구의 감사를 총괄**하고 불일치 사항을 시정 권고와 함께 학교 본부에 보고.',
        },
      },
    ],
  },
  {
    id: 'gdgoc',
    title: { en: 'Member, Google Developer Groups on Campus (GDGoC)', ko: 'Google Developer Groups on Campus (GDGoC) 멤버' },
    period: { en: 'Jan. 2025 – Present', ko: '2025.01 – 현재' },
    bullets: [
      {
        text: {
          en: 'Google AI, Cloud, Flutter, and Firebase community activities.',
          ko: 'Google AI, Cloud, Flutter, Firebase 커뮤니티 활동.',
        },
      },
    ],
  },
]

// Card summaries for the web view; the full resume entry opens in the detail dialog.
// Every figure here is quoted from the entry's own bullets.
export type Card = { brief: L; highlights?: L[]; tags?: string[]; featured?: boolean }

export const cards: Record<string, Card> = {
  riwha: {
    brief: {
      en: 'Data analysis and KPI verification for Green Sign, a two-way pedestrian-safety service at 9 crosswalks in Sejong City.',
      ko: '세종시 횡단보도 9곳에 설치된 양방향 보행자 안전 서비스 Green Sign의 데이터 분석과 KPI 검증.',
    },
    highlights: [
      { en: 'Tech lead, team of 4', ko: '4인 팀 테크 리드' },
      { en: '==~97%== OCR recall, day and night', ko: '주야간 OCR 재현율 ==약 97%==' },
      { en: 'Full stops ==+17.9 pp== with a pedestrian present', ko: '보행자가 있을 때 완전 정지 ==+17.9%p==' },
    ],
    tags: ['YOLO11', 'PaddleOCR', 'ONNX Runtime', 'Flask', 'GStreamer'],
  },
  bmai: {
    brief: {
      en: 'First-author study on medical AI agents that retrieve patient identifiers their task does not require (“silent access”).',
      ko: '과제에 필요 없는 환자 식별자를 조회하는 의료 AI 에이전트(‘조용한 접근’)에 관한 제1저자 연구.',
    },
    highlights: [
      { en: '==374,000== agent trials across 5 LLMs', ko: 'LLM 5종 대상 에이전트 시행 ==374,000회==' },
      { en: '==48–93%== of PHI tool calls left no trace', ko: 'PHI 도구 호출의 ==48–93%==가 흔적을 남기지 않음' },
      {
        en: 'Pre-execution gate cut DeepSeek V4 Pro’s silent access ==3.72% → near zero==',
        ko: '실행 전 게이트로 DeepSeek V4 Pro의 조용한 접근 ==3.72% → 거의 0==',
      },
    ],
    tags: ['LLM agents', 'Evaluation harness', 'Synthea', 'Bootstrap CIs'],
  },
  triage: {
    featured: true,
    brief: {
      en: 'Does changing one word in an emergency-triage definition change the acuity an LLM assigns to the same patient?',
      ko: '응급 중증도 분류 정의에서 단어 하나만 바꿔도 LLM이 같은 환자를 다르게 판단하는가?',
    },
    highlights: [
      {
        en: 'Level-1 probability rose in ==13/13== open-weight models (mean 0.17→0.47)',
        ko: '오픈 웨이트 모델 ==13/13==에서 1등급 확률 상승 (평균 0.17→0.47)',
      },
      { en: '==2nd prize==, Ajou SOFTCON 2026-2 poster', ko: 'Ajou SOFTCON 2026-2 포스터 ==2등상==' },
    ],
    tags: ['vLLM', 'Option logits', 'Activation patching'],
  },
  stillyours: {
    featured: true,
    brief: {
      en: 'Lets hospitals train models on external GPUs without exposing data to the cloud operator.',
      ko: '병원이 클라우드 운영자에게 데이터를 노출하지 않고 외부 GPU로 모델을 학습하게 해 주는 서비스.',
    },
    highlights: [
      { en: '==3rd place==, 2026 Medical AI Startup Competition', ko: '2026 의료 AI 창업 경진대회 ==3위==' },
      {
        en: 'Weights bit-identical to in-hospital training (==7/7== runs, same H100, non-confidential mode)',
        ko: '병원 내 학습과 비트 단위로 같은 가중치 (==7/7회==, 같은 H100·비기밀 모드)',
      },
    ],
    tags: ['Confidential Computing', 'HPKE / ML-KEM', 'RMIA'],
  },
  'ha-guard': {
    brief: {
      en: 'Early warning for guideline-defined in-hospital adverse events, built inside a secure hospital platform.',
      ko: '가이드라인 기준으로 정의한 원내 이상사건의 조기 경보. 병원의 보안 분석 플랫폼 안에서 구축.',
    },
    highlights: [{ en: 'Tech lead, team of 4 · HERO Challenge! 2026', ko: '4인 팀 테크 리드 · HERO Challenge! 2026' }],
    tags: ['OMOP CDM', 'Snowflake', 'HERO platform'],
  },
  osteoporosis: {
    brief: {
      en: 'Flags osteoporosis risk from dental panoramic X-rays already taken at routine visits.',
      ko: '정기 치과 진료에서 이미 찍은 파노라마 X선으로 골다공증 위험을 선별.',
    },
    highlights: [
      { en: 'Ajou University Hospital cohort of ==~30,000== patients', ko: '아주대학교병원 환자 ==약 3만 명== 코호트' },
      { en: 'External validation completed', ko: '외부 검증 완료' },
    ],
    tags: ['CNN', 'ViT', 'U-Net'],
  },
  'llm-router': {
    featured: true,
    brief: {
      en: 'Reframed LLM routing as maximizing score × P(budget pass), where any budget overrun zeroes the tier.',
      ko: '예산을 한 번만 넘어도 해당 티어가 0점이 되는 조건에서, LLM 라우팅을 ‘점수 × 예산 통과 확률’을 최대화하는 문제로 다시 정의.',
    },
    highlights: [
      { en: 'Expected score ==0.678== (vs. 0.619 without routing)', ko: '기대 점수 ==0.678== (라우팅 없이 0.619)' },
      { en: 'Budget pass rate ==≥0.999== in every tier', ko: '모든 티어에서 예산 통과율 ==≥0.999==' },
    ],
    tags: ['Python', 'ONNX Runtime', 'Docker'],
  },
  'dart-agent': {
    featured: true,
    brief: {
      en: 'QA agent over DART filings: code decides values and arithmetic, the LLM only writes claims from verified evidence.',
      ko: 'DART 공시 QA 에이전트. 값과 계산은 코드가 정하고 LLM은 검증된 근거로 문장만 작성.',
    },
    highlights: [
      { en: '==1,001== corrections linked into ==794== revision chains', ko: '정정 공시 ==1,001건==을 정정 체인 ==794개==로 연결' },
      { en: 'At most ==2== LLM calls per question', ko: '질문당 LLM 호출 최대 ==2회==' },
    ],
    tags: ['FastAPI', 'HyperCLOVA X'],
  },
  'target-safe': {
    brief: {
      en: 'Multi-agent workflow that triages 50–100 drug candidates into Go / Hold / No-Go with reasons.',
      ko: '후보물질 50–100개를 이유와 함께 Go / Hold / No-Go로 분류하는 멀티 에이전트 워크플로.',
    },
    highlights: [{ en: 'Critic agent blocks Go for out-of-domain candidates', ko: '영역 밖 후보는 Critic 에이전트가 Go 차단' }],
    tags: ['RDKit', 'scikit-learn', 'FastAPI'],
  },
  couponkok: {
    brief: {
      en: 'Benefit recommendation built on one rule: AI explains, never calculates.',
      ko: '"AI는 설명만 하고 계산하지 않는다"는 규칙으로 만든 혜택 추천 서비스.',
    },
    highlights: [{ en: '==14/14== privacy red-team scenarios passed', ko: '개인정보 레드팀 시나리오 ==14/14== 통과' }],
    tags: ['GCP Cloud Run', 'Google ADK', 'MCP'],
  },
  onguard: {
    brief: {
      en: 'Android scam warnings across 17 messengers; rules decide clear cases, an LLM only the ambiguous band.',
      ko: '메신저 17종의 사기 메시지를 경고하는 Android 앱. 명확한 경우는 규칙이 판정하고 애매한 경우만 LLM에 맡김.',
    },
    highlights: [{ en: '==101== unit tests, including false-positive cases', ko: '오탐 사례를 포함한 단위 테스트 ==101개==' }],
    tags: ['Kotlin', 'Jetpack Compose', 'Gemma'],
  },
  signup: {
    brief: {
      en: 'Real-time sign-language recognition with calibrated feedback for learners.',
      ko: '학습자에게 보정된 피드백을 주는 실시간 수어 인식 플랫폼.',
    },
    highlights: [
      { en: 'Excellence Award (==3rd place==), Google–Ajou Capstone Contest', ko: '구글–아주대 캡스톤 경진대회 우수상 (==3위==)' },
    ],
    tags: ['PyTorch', 'MediaPipe', 'FastAPI'],
  },
  marl: {
    brief: {
      en: 'Evader agent and training pipeline for pursuit–evasion in a Unity digital twin.',
      ko: 'Unity 디지털 트윈에서 추격과 회피를 학습하는 회피 에이전트와 학습 파이프라인.',
    },
    highlights: [{ en: '==100%== survival, ==68%== goal-reach over 50 episodes', ko: '50 에피소드 평가에서 생존 ==100%==, 목표 도달 ==68%==' }],
    tags: ['Unity ML-Agents', 'PPO'],
  },
  'mars-notes': {
    brief: {
      en: 'RAG pipeline that drafts clinical notes from MIMIC-III records.',
      ko: 'MIMIC-III 기록으로 의무기록 초안을 만드는 RAG 파이프라인.',
    },
    highlights: [
      { en: 'RAG recall ==62% → 81%==', ko: 'RAG 재현율 ==62% → 81%==' },
      { en: '==2nd== in the preliminary round, MARS Datathon', ko: 'MARS 데이터톤 예선 ==2위==' },
    ],
    tags: ['RAG', 'LangChain', 'MIMIC-III'],
  },
  inference: {
    brief: {
      en: 'Speculative decoding, AWQ quantization and prefix caching with vLLM on A100 / H100.',
      ko: 'A100·H100에서 vLLM으로 추측 디코딩, AWQ 양자화, 프리픽스 캐싱을 다룸.',
    },
    highlights: [{ en: '==1.67×== speed-up at batch 1, token-identical output', ko: '배치 1에서 ==1.67배== 가속, 출력 토큰 동일' }],
    tags: ['vLLM', 'EAGLE-3', 'AWQ'],
  },
}
