# korean-insurance-premium-cert — 보험료 납부·사업장 부과 내역 조회 (Korean insurance premium and workplace charge records)

[![npm](https://img.shields.io/npm/v/korean-insurance-premium-cert.svg)](https://www.npmjs.com/package/korean-insurance-premium-cert) [![license](https://img.shields.io/npm/l/korean-insurance-premium-cert.svg)](LICENSE)

**건강·연금보험료 납부 현황, 사업장 사회보험료, 건강검진 결과를 본인 승인으로 받아오는 Node.js 라이브러리.** Fetch Korean insurance premium payment, workplace charge and health checkup records.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert) · [개발가이드](https://apick.app/dev_guide/data_nhis_payment_certificate?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-insurance-premium-cert
```

```js
const { requestNhisPaymentCertificate } = require('korean-insurance-premium-cert');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestNhisPaymentCertificate({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestNhisPaymentCertificate({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**건강보험료 납부확인서 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_nhis_payment_certificate/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_nhis_payment_certificate \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [건강보험료 납부확인서 조회 요청 개발가이드](https://apick.app/dev_guide/data_nhis_payment_certificate?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-insurance-premium-cert` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-insurance-premium-cert').requestNhisPaymentCertificate({'name':'sample-name','birthDate':'sample-birthDate','phone':'sample-phone','authProvider':'sample-authProvider','telco':'sample-telco'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestNhisPaymentCertificate } = require('korean-insurance-premium-cert');

const result = await requestNhisPaymentCertificate({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestNhisPaymentCertificate()` | 건강보험료 납부확인서 조회 요청 | 20P |
| `getNhisPaymentCertificate()` | 건강보험료 납부확인서 결과 조회 | 개발가이드 참고 |
| `requestNhisPremiumStatus()` | 건강·연금보험료 납부 현황 조회 요청 | 20P |
| `getNhisPremiumStatus()` | 건강·연금보험료 납부 현황 결과 조회 | 개발가이드 참고 |
| `requestNhisBundle()` | 건강보험 통합조회· 조회 요청 | 20P |
| `getNhisBundle()` | 건강보험 통합조회· 결과 조회 | 개발가이드 참고 |
| `requestHealthCheckup()` | 국가 건강검진 결과 조회 요청 | 20P |
| `getHealthCheckup()` | 국가 건강검진 결과 결과 조회 | 개발가이드 참고 |
| `requestSocialInsuranceWorkplace()` | 사업장 4대 사회보험료 조회 요청 | 20P |
| `getSocialInsuranceWorkplace()` | 사업장 4대 사회보험료 결과 조회 | 개발가이드 참고 |
| `requestEmploymentInsuranceBurden()` | 고용·산재보험 사업장 부과내역 조회 요청 | 20P |
| `getEmploymentInsuranceBurden()` | 고용·산재보험 사업장 부과내역 결과 조회 | 개발가이드 참고 |
| `requestStandardPayHistory()` | 중소기업사업주 기준보수이력 조회 요청 | 20P |
| `getStandardPayHistory()` | 중소기업사업주 기준보수이력 결과 조회 | 개발가이드 참고 |
| `waitForNhisPaymentCertificate(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForNhisPremiumStatus(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForNhisBundle(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForHealthCheckup(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForSocialInsuranceWorkplace(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForEmploymentInsuranceBurden(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForStandardPayHistory(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestNhisPaymentCertificate(input, options?)` — 건강보험료 납부확인서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `business_no` | string | 선택 | 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) |
| `year` | string | 선택 | 조회 연도 4자리. 없으면 올해 |
| `yearFrom` | string | 선택 | 조회 시작 연도 4자리 |
| `yearTo` | string | 선택 | 조회 종료 연도 4자리 |
| `monthFrom` | string | 선택 | 조회 시작 월 1~12. 없으면 1 |
| `monthTo` | string | 선택 | 조회 종료 월 1~12. 없으면 12 |
| `purpose` | string | 선택 | 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)· chool(학교제출용)·income_tax(종합소득세신고용) |
| `language` | string | 선택 | 국문(ko, 기본) 또는 영문(en) |
| `insurance` | string | 선택 | all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) |
| `workplace` | string | 선택 | 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 |
| `format` | string | 선택 | pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getNhisPaymentCertificate(input, options?)` — 건강보험료 납부확인서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestNhisPremiumStatus(input, options?)` — 건강·연금보험료 납부 현황 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `se` | string | 선택 | 구분 코드. 기본 01. 실측에서 확정한다. |
| `fromYm` | string | 선택 | 조회시작년월 YYYYMM. 기본 올해 1월 |
| `toYm` | string | 선택 | 조회종료년월 YYYYMM. 기본 이번 달 |

### `getNhisPremiumStatus(input, options?)` — 건강·연금보험료 납부 현황 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestNhisBundle(input, options?)` — 건강보험 통합조회· 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `products` | string | 선택 | 받을 항목을 고릅니다. 상품 키 또는 한글 이름을 배열로 보내거나 쉼표로 구분합니다. 주지 않으면 전체를 받고 전체 단가로 과금하며, 주면 고른 항목만 인증·조회하고 고른 항목 단가의 합으로 과금합니다. 항목별 단가는 '받을 수 있는 항목' 목록에 표시됩니다. |
| `insuranceYears` | string | 선택 | 보험료 조회 연수(1~3). 기본 1 |
| `business_no` | string | 선택 | 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) |
| `year` | string | 선택 | 조회 연도 4자리. 없으면 올해 |
| `yearFrom` | string | 선택 | 조회 시작 연도 4자리 |
| `yearTo` | string | 선택 | 조회 종료 연도 4자리 |
| `monthFrom` | string | 선택 | 조회 시작 월 1~12. 없으면 1 |
| `monthTo` | string | 선택 | 조회 종료 월 1~12. 없으면 12 |
| `purpose` | string | 선택 | 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)· chool(학교제출용)·income_tax(종합소득세신고용) |
| `language` | string | 선택 | 국문(ko, 기본) 또는 영문(en) |
| `insurance` | string | 선택 | all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) |
| `workplace` | string | 선택 | 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 |
| `format` | string | 선택 | pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 |
| `business_type` | string | 선택 | 사업자 구분. corporate(법인)는 없으면 per onal |

### `getNhisBundle(input, options?)` — 건강보험 통합조회· 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestHealthCheckup(input, options?)` — 국가 건강검진 결과 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |

### `getHealthCheckup(input, options?)` — 국가 건강검진 결과 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestSocialInsuranceWorkplace(input, options?)` — 사업장 4대 사회보험료 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `unifiedNo` | string | 필수 | 통합납부번호 |

### `getSocialInsuranceWorkplace(input, options?)` — 사업장 4대 사회보험료 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestEmploymentInsuranceBurden(input, options?)` — 고용·산재보험 사업장 부과내역 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `bizRegNo` | string | 필수 | 사업자관리번호(사업장의 고용·산재보험 사업자관리번호) |
| `insuranceYear` | string | 선택 | 보험연도 4자리. 기본 올해 |
| `rounding` | string | 선택 | 단수처리 여부. Y 또는 N. 기본 빈 값(화면 기본) |
| `repRrno` | string | 선택 | 대표자 주민등록번호 앞자리 6자리. 개인 사업장이면 생략(로그인 세션 값 사용) |

### `getEmploymentInsuranceBurden(input, options?)` — 고용·산재보험 사업장 부과내역 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestStandardPayHistory(input, options?)` — 중소기업사업주 기준보수이력 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `insrncSe` | string | 선택 | 보험구분 코드. 실측에서 확정한다. 생략 가능 |
| `workplaceName` | string | 필수 | 사업장명 |
| `ownerName` | string | 필수 | 대표자명 |
| `ownerRrno` | string | 필수 | 대표자 주민등록번호 13자리 |
| `insuranceYear` | string | 선택 | 보험연도 4자리. 기본 올해 |

### `getStandardPayHistory(input, options?)` — 중소기업사업주 기준보수이력 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForNhisPaymentCertificate`

```js
const { requestNhisPaymentCertificate, waitForNhisPaymentCertificate } = require('korean-insurance-premium-cert');
const accepted = await requestNhisPaymentCertificate({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForNhisPaymentCertificate(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForNhisPremiumStatus`

```js
const { requestNhisPremiumStatus, waitForNhisPremiumStatus } = require('korean-insurance-premium-cert');
const accepted = await requestNhisPremiumStatus({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForNhisPremiumStatus(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForNhisBundle`

```js
const { requestNhisBundle, waitForNhisBundle } = require('korean-insurance-premium-cert');
const accepted = await requestNhisBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForNhisBundle(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForHealthCheckup`

```js
const { requestHealthCheckup, waitForHealthCheckup } = require('korean-insurance-premium-cert');
const accepted = await requestHealthCheckup({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForHealthCheckup(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForSocialInsuranceWorkplace`

```js
const { requestSocialInsuranceWorkplace, waitForSocialInsuranceWorkplace } = require('korean-insurance-premium-cert');
const accepted = await requestSocialInsuranceWorkplace({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', unifiedNo: 'sample-unifiedNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForSocialInsuranceWorkplace(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForEmploymentInsuranceBurden`

```js
const { requestEmploymentInsuranceBurden, waitForEmploymentInsuranceBurden } = require('korean-insurance-premium-cert');
const accepted = await requestEmploymentInsuranceBurden({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', bizRegNo: 'sample-bizRegNo', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForEmploymentInsuranceBurden(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForStandardPayHistory`

```js
const { requestStandardPayHistory, waitForStandardPayHistory } = require('korean-insurance-premium-cert');
const accepted = await requestStandardPayHistory({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', workplaceName: 'sample-workplaceName', ownerName: 'sample-ownerName', ownerRrno: 'sample-ownerRrno', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForStandardPayHistory(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**본인 명의가 아니어도 되나요?**

아니요. 조회 대상 본인이 본인 명의 휴대폰으로 승인해야 결과를 받을 수 있습니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-pension-cert | [npm](https://www.npmjs.com/package/korean-pension-cert) | [GitHub](https://github.com/lead788/korean-pension-cert) |
| korean-employment-cert | [npm](https://www.npmjs.com/package/korean-employment-cert) | [GitHub](https://github.com/lead788/korean-employment-cert) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_nhis_payment_certificate?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-insurance-premium-cert)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
