import { generateRsaKeyPair, publicKeyToJwk } from '../utils/crypto';
import * as crypto from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { Injectable } from '@nestjs/common';

type CryptoKey = crypto.KeyObject;

interface KeyPair {
  kid: string;
  publicKey: CryptoKey;
  privateKey: CryptoKey;
  createdAt: Date;
}

interface SerializedKeyPair {
  kid: string;
  publicKey: string;
  privateKey: string;
  createdAt: string;
}

@Injectable()
export class KeyManager {
  private keys: KeyPair[] = [];
  private readonly maxKeys: number = 5;
  private readonly rotationInterval: number = 24 * 60 * 60 * 1000; // 24 hours
  private readonly keysDir: string = path.join(process.cwd(), 'keys');
  private readonly keysFile: string = path.join(this.keysDir, 'jwks.json');

  constructor() {
    this.loadKeys();

    if (this.keys.length === 0) {
      this.initializeKey();
    }

    setInterval(() => this.rotateKeys(), this.rotationInterval);
  }

  private loadKeys() {
    try {
      if (!fs.existsSync(this.keysDir)) {
        fs.mkdirSync(this.keysDir, { recursive: true });
      }

      if (fs.existsSync(this.keysFile)) {
        const data = fs.readFileSync(this.keysFile, 'utf8');
        const serializedKeys = JSON.parse(data) as SerializedKeyPair[];

        this.keys = serializedKeys.map(key => ({
          kid: key.kid,
          publicKey: crypto.createPublicKey(key.publicKey),
          privateKey: crypto.createPrivateKey(key.privateKey),
          createdAt: new Date(key.createdAt),
        }));

        console.log(`Loaded ${this.keys.length} keys from storage`);
      }
    } catch (error) {
      console.error('Error loading keys:', error);
      this.keys = [];
    }
  }

  private saveKeys() {
    try {
      if (!fs.existsSync(this.keysDir)) {
        fs.mkdirSync(this.keysDir, { recursive: true });
      }

      const serializedKeys: SerializedKeyPair[] = this.keys.map(key => ({
        kid: key.kid,
        publicKey: key.publicKey
          .export({ type: 'pkcs1', format: 'pem' })
          .toString(),
        privateKey: key.privateKey
          .export({ type: 'pkcs1', format: 'pem' })
          .toString(),
        createdAt: key.createdAt.toISOString(),
      }));

      fs.writeFileSync(
        this.keysFile,
        JSON.stringify(serializedKeys, null, 2),
        'utf8'
      );

      console.log(`Saved ${serializedKeys.length} keys to storage`);
    } catch (error) {
      console.error('Error saving keys:', error);
    }
  }

  private initializeKey() {
    const { publicKey, privateKey } = generateRsaKeyPair();
    const kid = uuidv4();

    this.keys.push({
      kid,
      publicKey,
      privateKey,
      createdAt: new Date(),
    });

    this.saveKeys();
  }

  private rotateKeys() {
    const { publicKey, privateKey } = generateRsaKeyPair();
    const kid = uuidv4();

    this.keys.push({
      kid,
      publicKey,
      privateKey,
      createdAt: new Date(),
    });

    if (this.keys.length > this.maxKeys) {
      this.keys.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
      this.keys = this.keys.slice(-this.maxKeys);
    }

    this.saveKeys();
  }

  getSigningKey(): { kid: string; privateKey: CryptoKey } {
    const latestKey = this.keys.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    )[0];

    if (!latestKey) {
      throw new Error('No signing keys available');
    }

    return {
      kid: latestKey.kid,
      privateKey: latestKey.privateKey,
    };
  }

  async getJwks(): Promise<{ keys: Record<string, unknown>[] }> {
    const jwks: Record<string, unknown>[] = await Promise.all(
      this.keys.map(async ({ kid, publicKey }) => {
        return (await publicKeyToJwk(publicKey, kid)) as Record<
          string,
          unknown
        >;
      })
    );

    return { keys: jwks };
  }
}
