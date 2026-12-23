const ua = navigator.userAgent;

const isAndroid = /Android|Adr/.test(ua);
const isIOS = /\(i[^;]+;( U;)? CPU.+Mac OS X/.test(ua);
// 微信小程序
const isMPWechat = /miniProgram/i.test(ua) && /micromessenger/i.test(ua);
// 支付宝小程序
const isMPAlipay = ua.includes("AlipayClient");

export const isPC = !(isAndroid || isIOS || isMPWechat || isMPAlipay);
