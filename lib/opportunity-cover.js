export function isValidOpportunityCover(value) {
  if (typeof value !== "string" || !/^https:\/\//i.test(value.trim())) return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function placeholderOpportunityCover(type) {
  if (type==="research" || type==="fellowship") return "/opportunity-covers/research.svg";
  if (type==="conference" || type==="exchange" || type==="volunteering") return "/opportunity-covers/exchange.svg";
  if (type==="training" || type==="summer_program") return "/opportunity-covers/training.svg";
  return "/opportunity-covers/study.svg";
}
