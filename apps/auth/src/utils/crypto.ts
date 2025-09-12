import * as crypto from 'crypto';
import { exportJWK } from 'jose';

type CryptoKey = crypto.KeyObject;

export const generateRsaKeyPair = (): {
  publicKey: CryptoKey;
  privateKey: CryptoKey;
} => {
  const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem',
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem',
    },
  });

  const publicKeyObj = crypto.createPublicKey(publicKey);
  const privateKeyObj = crypto.createPrivateKey(privateKey);

  return {
    publicKey: publicKeyObj,
    privateKey: privateKeyObj,
  };
};

export const publicKeyToJwk = async (
  publicKey: CryptoKey,
  kid: string
): Promise<any> => {
  const jwk = await exportJWK(publicKey);
  return {
    ...jwk,
    kid,
    alg: 'RS256',
    use: 'sig',
  };
};
