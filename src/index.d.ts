export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestNhisPaymentCertificateInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) */
	business_no?: string;
	/** 조회 연도 4자리. 없으면 올해 */
	year?: string;
	/** 조회 시작 연도 4자리 */
	yearFrom?: string;
	/** 조회 종료 연도 4자리 */
	yearTo?: string;
	/** 조회 시작 월 1~12. 없으면 1 */
	monthFrom?: string;
	/** 조회 종료 월 1~12. 없으면 12 */
	monthTo?: string;
	/** 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)· school(학교제출용)·income_tax(종합소득세신고용) */
	purpose?: string;
	/** 국문(ko, 기본) 또는 영문(en) */
	language?: string;
	/** all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) */
	insurance?: string;
	/** 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 */
	workplace?: string;
	/** pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 */
	format?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 건강보험료 납부확인서 조회 요청 */
export function requestNhisPaymentCertificate(input: RequestNhisPaymentCertificateInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNhisPaymentCertificateInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 건강보험료 납부확인서 결과 조회 */
export function getNhisPaymentCertificate(input: GetNhisPaymentCertificateInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNhisPremiumStatusInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 구분 코드. 기본 01. 실측에서 확정한다. */
	se?: string;
	/** 조회시작년월 YYYYMM. 기본 올해 1월 */
	fromYm?: string;
	/** 조회종료년월 YYYYMM. 기본 이번 달 */
	toYm?: string;
}
/** 건강·연금보험료 납부 현황 조회 요청 */
export function requestNhisPremiumStatus(input: RequestNhisPremiumStatusInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNhisPremiumStatusInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 건강·연금보험료 납부 현황 결과 조회 */
export function getNhisPremiumStatus(input: GetNhisPremiumStatusInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNhisBundleInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 받을 항목을 고릅니다. 상품 키 또는 한글 이름을 배열로 보내거나 쉼표로 구분합니다. 주지 않으면 전체를 받고 전체 단가로 과금하며, 주면 고른 항목만 인증·조회하고 고른 항목 단가의 합으로 과금합니다. 항목별 단가는 '받을 수 있는 항목' 목록에 표시됩니다. */
	products?: string;
	/** 보험료 조회 연수(1~3). 기본 1 */
	insuranceYears?: string;
	/** 사업장 납부확인서의 PDF 비밀번호로 쓸 사업자등록번호(숫자 10자리) */
	business_no?: string;
	/** 조회 연도 4자리. 없으면 올해 */
	year?: string;
	/** 조회 시작 연도 4자리 */
	yearFrom?: string;
	/** 조회 종료 연도 4자리 */
	yearTo?: string;
	/** 조회 시작 월 1~12. 없으면 1 */
	monthFrom?: string;
	/** 조회 종료 월 1~12. 없으면 12 */
	monthTo?: string;
	/** 발급 용도. payment(납부확인용, 기본)·year_end(연말정산용)· school(학교제출용)·income_tax(종합소득세신고용) */
	purpose?: string;
	/** 국문(ko, 기본) 또는 영문(en) */
	language?: string;
	/** all(건강·장기요양, 기본)·health(건강만)·longterm(장기요양만) */
	insurance?: string;
	/** 발급할 사업장. 사업장명·사업장관리번호·1부터 시작하는 순번. 없으면 첫 번째 */
	workplace?: string;
	/** pdf(기본) 또는 both. both 는 문서와 조회 요약을 함께 준다 */
	format?: string;
	/** 사업자 구분. corporate(법인)는 공동인증서가 필수, personal(개인)은 간편인증·공동인증서 모두 가능. 없으면 personal */
	business_type?: string;
}
/** 건강보험 통합조회· 조회 요청 */
export function requestNhisBundle(input: RequestNhisBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNhisBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 건강보험 통합조회· 결과 조회 */
export function getNhisBundle(input: GetNhisBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestHealthCheckupInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 국가 건강검진 결과 조회 요청 */
export function requestHealthCheckup(input: RequestHealthCheckupInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetHealthCheckupInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 국가 건강검진 결과 결과 조회 */
export function getHealthCheckup(input: GetHealthCheckupInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestSocialInsuranceWorkplaceInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 통합납부번호 */
	unifiedNo: string;
}
/** 사업장 4대 사회보험료 조회 요청 */
export function requestSocialInsuranceWorkplace(input: RequestSocialInsuranceWorkplaceInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetSocialInsuranceWorkplaceInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 사업장 4대 사회보험료 결과 조회 */
export function getSocialInsuranceWorkplace(input: GetSocialInsuranceWorkplaceInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestEmploymentInsuranceBurdenInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업자관리번호(사업장의 고용·산재보험 사업자관리번호) */
	bizRegNo: string;
	/** 보험연도 4자리. 기본 올해 */
	insuranceYear?: string;
	/** 단수처리 여부. Y 또는 N. 기본 빈 값(화면 기본) */
	rounding?: string;
	/** 대표자 주민등록번호 앞자리 6자리. 개인 사업장이면 생략(로그인 세션 값 사용) */
	repRrno?: string;
}
/** 고용·산재보험 사업장 부과내역 조회 요청 */
export function requestEmploymentInsuranceBurden(input: RequestEmploymentInsuranceBurdenInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetEmploymentInsuranceBurdenInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 고용·산재보험 사업장 부과내역 결과 조회 */
export function getEmploymentInsuranceBurden(input: GetEmploymentInsuranceBurdenInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestStandardPayHistoryInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 보험구분 코드. 실측에서 확정한다. 생략 가능 */
	insrncSe?: string;
	/** 사업장명 */
	workplaceName: string;
	/** 대표자명 */
	ownerName: string;
	/** 대표자 주민등록번호 13자리 */
	ownerRrno: string;
	/** 보험연도 4자리. 기본 올해 */
	insuranceYear?: string;
}
/** 중소기업사업주 기준보수이력 조회 요청 */
export function requestStandardPayHistory(input: RequestStandardPayHistoryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetStandardPayHistoryInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 중소기업사업주 기준보수이력 결과 조회 */
export function getStandardPayHistory(input: GetStandardPayHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForNhisPaymentCertificate(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNhisPremiumStatus(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNhisBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForHealthCheckup(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForSocialInsuranceWorkplace(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForEmploymentInsuranceBurden(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForStandardPayHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestNhisPaymentCertificate(input: RequestNhisPaymentCertificateInput, options?: ApickOptions): Promise<ApickResponse>;
	getNhisPaymentCertificate(input: GetNhisPaymentCertificateInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNhisPremiumStatus(input: RequestNhisPremiumStatusInput, options?: ApickOptions): Promise<ApickResponse>;
	getNhisPremiumStatus(input: GetNhisPremiumStatusInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNhisBundle(input: RequestNhisBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getNhisBundle(input: GetNhisBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestHealthCheckup(input: RequestHealthCheckupInput, options?: ApickOptions): Promise<ApickResponse>;
	getHealthCheckup(input: GetHealthCheckupInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestSocialInsuranceWorkplace(input: RequestSocialInsuranceWorkplaceInput, options?: ApickOptions): Promise<ApickResponse>;
	getSocialInsuranceWorkplace(input: GetSocialInsuranceWorkplaceInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestEmploymentInsuranceBurden(input: RequestEmploymentInsuranceBurdenInput, options?: ApickOptions): Promise<ApickResponse>;
	getEmploymentInsuranceBurden(input: GetEmploymentInsuranceBurdenInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestStandardPayHistory(input: RequestStandardPayHistoryInput, options?: ApickOptions): Promise<ApickResponse>;
	getStandardPayHistory(input: GetStandardPayHistoryInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForNhisPaymentCertificate(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNhisPremiumStatus(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNhisBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForHealthCheckup(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForSocialInsuranceWorkplace(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForEmploymentInsuranceBurden(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForStandardPayHistory(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestNhisPaymentCertificate;
export default main;
