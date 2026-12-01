export const config = {
  whatsapp: "+5491132271405",
  web3formsKey: "93d6ecb2-ce5f-4d1d-b957-b33515bdc672",
  turnstileSiteKey: "0x4AAAAAAGbSyiBiXiAorL78",
};

export const enc = (s: string) => btoa(s.split("").reverse().join(""));
