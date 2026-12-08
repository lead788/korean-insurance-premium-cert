'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestNhisPaymentCertificate: { path: "/rest/req_nhis_payment_certificate", method: "POST" },
	getNhisPaymentCertificate: { path: "/rest/get_nhis_payment_certificate", method: "POST" },
	requestNhisPremiumStatus: { path: "/rest/req_nhis_premium_status", method: "POST" },
	getNhisPremiumStatus: { path: "/rest/get_nhis_premium_status", method: "POST" },
	requestNhisBundle: { path: "/rest/req_nhis_bundle", method: "POST" },
	getNhisBundle: { path: "/rest/get_nhis_bundle", method: "POST" },
	requestHealthCheckup: { path: "/rest/req_health_checkup", method: "POST" },
	getHealthCheckup: { path: "/rest/get_health_checkup", method: "POST" },
	requestSocialInsuranceWorkplace: { path: "/rest/req_social_insurance_workplace", method: "POST" },
	getSocialInsuranceWorkplace: { path: "/rest/get_social_insurance_workplace", method: "POST" },
	requestEmploymentInsuranceBurden: { path: "/rest/req_employment_insurance_burden", method: "POST" },
	getEmploymentInsuranceBurden: { path: "/rest/get_employment_insurance_burden", method: "POST" },
	requestStandardPayHistory: { path: "/rest/req_standard_pay_history", method: "POST" },
	getStandardPayHistory: { path: "/rest/get_standard_pay_history", method: "POST" },
};

/** 건강보험료 납부확인서 조회 요청 */
function requestNhisPaymentCertificate(input, options) {
	return request(OPS.requestNhisPaymentCertificate, input, options);
}

/** 건강보험료 납부확인서 결과 조회 */
function getNhisPaymentCertificate(input, options) {
	return request(OPS.getNhisPaymentCertificate, input, options);
}

/** 건강·연금보험료 납부 현황 조회 요청 */
function requestNhisPremiumStatus(input, options) {
	return request(OPS.requestNhisPremiumStatus, input, options);
}

/** 건강·연금보험료 납부 현황 결과 조회 */
function getNhisPremiumStatus(input, options) {
	return request(OPS.getNhisPremiumStatus, input, options);
}

/** 건강보험 통합조회· 조회 요청 */
function requestNhisBundle(input, options) {
	return request(OPS.requestNhisBundle, input, options);
}

/** 건강보험 통합조회· 결과 조회 */
function getNhisBundle(input, options) {
	return request(OPS.getNhisBundle, input, options);
}

/** 국가 건강검진 결과 조회 요청 */
function requestHealthCheckup(input, options) {
	return request(OPS.requestHealthCheckup, input, options);
}

/** 국가 건강검진 결과 결과 조회 */
function getHealthCheckup(input, options) {
	return request(OPS.getHealthCheckup, input, options);
}

/** 사업장 4대 사회보험료 조회 요청 */
function requestSocialInsuranceWorkplace(input, options) {
	return request(OPS.requestSocialInsuranceWorkplace, input, options);
}

/** 사업장 4대 사회보험료 결과 조회 */
function getSocialInsuranceWorkplace(input, options) {
	return request(OPS.getSocialInsuranceWorkplace, input, options);
}

/** 고용·산재보험 사업장 부과내역 조회 요청 */
function requestEmploymentInsuranceBurden(input, options) {
	return request(OPS.requestEmploymentInsuranceBurden, input, options);
}

/** 고용·산재보험 사업장 부과내역 결과 조회 */
function getEmploymentInsuranceBurden(input, options) {
	return request(OPS.getEmploymentInsuranceBurden, input, options);
}

/** 중소기업사업주 기준보수이력 조회 요청 */
function requestStandardPayHistory(input, options) {
	return request(OPS.requestStandardPayHistory, input, options);
}

/** 중소기업사업주 기준보수이력 결과 조회 */
function getStandardPayHistory(input, options) {
	return request(OPS.getStandardPayHistory, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNhisPaymentCertificate(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNhisPaymentCertificate({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNhisPremiumStatus(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNhisPremiumStatus({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNhisBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNhisBundle({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForHealthCheckup(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getHealthCheckup({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForSocialInsuranceWorkplace(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getSocialInsuranceWorkplace({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForEmploymentInsuranceBurden(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getEmploymentInsuranceBurden({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForStandardPayHistory(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getStandardPayHistory({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestNhisPaymentCertificate: bind(requestNhisPaymentCertificate),
		getNhisPaymentCertificate: bind(getNhisPaymentCertificate),
		requestNhisPremiumStatus: bind(requestNhisPremiumStatus),
		getNhisPremiumStatus: bind(getNhisPremiumStatus),
		requestNhisBundle: bind(requestNhisBundle),
		getNhisBundle: bind(getNhisBundle),
		requestHealthCheckup: bind(requestHealthCheckup),
		getHealthCheckup: bind(getHealthCheckup),
		requestSocialInsuranceWorkplace: bind(requestSocialInsuranceWorkplace),
		getSocialInsuranceWorkplace: bind(getSocialInsuranceWorkplace),
		requestEmploymentInsuranceBurden: bind(requestEmploymentInsuranceBurden),
		getEmploymentInsuranceBurden: bind(getEmploymentInsuranceBurden),
		requestStandardPayHistory: bind(requestStandardPayHistory),
		getStandardPayHistory: bind(getStandardPayHistory),
		waitForNhisPaymentCertificate: function (id, options) { return waitForNhisPaymentCertificate(id, Object.assign({}, base, options)); },
		waitForNhisPremiumStatus: function (id, options) { return waitForNhisPremiumStatus(id, Object.assign({}, base, options)); },
		waitForNhisBundle: function (id, options) { return waitForNhisBundle(id, Object.assign({}, base, options)); },
		waitForHealthCheckup: function (id, options) { return waitForHealthCheckup(id, Object.assign({}, base, options)); },
		waitForSocialInsuranceWorkplace: function (id, options) { return waitForSocialInsuranceWorkplace(id, Object.assign({}, base, options)); },
		waitForEmploymentInsuranceBurden: function (id, options) { return waitForEmploymentInsuranceBurden(id, Object.assign({}, base, options)); },
		waitForStandardPayHistory: function (id, options) { return waitForStandardPayHistory(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestNhisPaymentCertificate;
module.exports.default = requestNhisPaymentCertificate;
Object.assign(module.exports, { requestNhisPaymentCertificate, getNhisPaymentCertificate, requestNhisPremiumStatus, getNhisPremiumStatus, requestNhisBundle, getNhisBundle, requestHealthCheckup, getHealthCheckup, requestSocialInsuranceWorkplace, getSocialInsuranceWorkplace, requestEmploymentInsuranceBurden, getEmploymentInsuranceBurden, requestStandardPayHistory, getStandardPayHistory, waitForNhisPaymentCertificate, waitForNhisPremiumStatus, waitForNhisBundle, waitForHealthCheckup, waitForSocialInsuranceWorkplace, waitForEmploymentInsuranceBurden, waitForStandardPayHistory, createClient, ApickError });
