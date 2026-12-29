// 非 HTTPS 环境没有剪贴板接口，此时返回 false
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
