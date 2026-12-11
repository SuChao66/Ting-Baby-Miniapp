import CryptoJS from "crypto-js";

// AES 密钥（前后端需保持一致），来自 .env 的 TARO_APP_SECRET_KEY
const SECRET_KEY = CryptoJS.enc.Utf8.parse(process.env.TARO_APP_SECRET_KEY);

/**
 * AES 加密：密码明文 → Base64 密文。
 * 必须和后端 AesUtil 的 AES/ECB/PKCS5Padding 对得上（ECB + Pkcs7）。
 */
export function encrypt(plainText: string): string {
  const encrypted = CryptoJS.AES.encrypt(plainText, SECRET_KEY, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7,
  });

  return encrypted.toString();
}
