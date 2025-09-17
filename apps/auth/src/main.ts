import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AuthModule } from './auth.module';

// Type for CORS origin callback
type CorsCallback = (error: Error | null, allow?: boolean) => void;

async function bootstrap(): Promise<void> {
  try {
    const app = await NestFactory.create(AuthModule);

    const configService = app.get(ConfigService);
    const PORT = configService.get<number>('PORT', 3002);
    const CORS_ALLOWED_ORIGINS_STRING = configService.get<string>(
      'CORS_ALLOWED_ORIGINS'
    );

    // Default secure origins (only localhost development ports)
    const DEFAULT_ALLOWED_ORIGINS: string[] = [
      'http://localhost:3000', // Frontend/Client app
      'http://localhost:3001', // User management service + OpenAPI UI
      'http://localhost:3002', // Auth service (for self-calls)
    ];

    let corsOrigins: string[] = DEFAULT_ALLOWED_ORIGINS;

    if (CORS_ALLOWED_ORIGINS_STRING) {
      // Parse and validate origins from environment
      const configuredOrigins = CORS_ALLOWED_ORIGINS_STRING.split(',')
        .map((origin: string) => origin.trim())
        .filter((origin: string) => {
          // Only allow valid HTTP/HTTPS URLs
          try {
            const url = new URL(origin);
            return url.protocol === 'http:' || url.protocol === 'https:';
          } catch {
            console.warn(`⚠️  Invalid CORS origin ignored: ${origin}`);
            return false;
          }
        });

      if (configuredOrigins.length > 0) {
        corsOrigins = configuredOrigins;
        console.log('✅ Using configured CORS origins:', corsOrigins);
      } else {
        console.warn('⚠️  No valid CORS origins in config, using defaults');
      }
    } else {
      console.log(
        '📝 CORS_ALLOWED_ORIGINS not set, using secure defaults:',
        corsOrigins
      );
    }

    // CORS configuration with proper typing
    const corsOptions: CorsOptions = {
      origin: (origin: string | undefined, callback: CorsCallback) => {
        // Allow requests with no origin (mobile apps, Postman, etc.)
        if (!origin) {
          return callback(null, true);
        }

        // Check if origin is in allowed list
        if (corsOrigins.includes(origin)) {
          return callback(null, true);
        }

        // Block unauthorized origins
        console.warn(
          `🚫 Blocked CORS request from unauthorized origin: ${origin}`
        );
        const error = new Error(
          `CORS policy violation: Origin ${origin} is not allowed`
        );
        return callback(error, false);
      },
      methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'Accept',
        'Origin',
        'X-Requested-With',
      ],
      credentials: true, // Allow cookies and credentials
      optionsSuccessStatus: 200, // For legacy browser support
    };

    // Enable CORS with typed options
    app.enableCors(corsOptions);

    await app.listen(PORT);

    console.log(`🚀 Auth Service is running on port ${PORT}`);
    console.log(`🔒 CORS enabled for origins: ${corsOrigins.join(', ')}`);
    console.log(`📚 Health check: http://localhost:${PORT}`);
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error occurred';
    console.error('❌ Error starting the Auth Service:', errorMessage);
    process.exit(1);
  }
}

void bootstrap();
