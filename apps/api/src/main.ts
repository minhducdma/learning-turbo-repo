import { NestFactory } from '@nestjs/core';
import { apiReference } from '@scalar/nestjs-api-reference';
import { readFileSync } from 'fs';
import { load } from 'js-yaml';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  // Load OpenAPI spec from YAML file
  const specPath = join(__dirname, '../../../specs/api.yaml');
  const yamlContent = readFileSync(specPath, 'utf8');
  const openApiSpec = load(yamlContent) as Record<string, any>;

  // Setup Scalar API documentation
  app.use(
    '/docs',
    apiReference({
      theme: 'kepler',
      content: openApiSpec,
    }),
  );

  console.log('🚀 Server running on http://localhost:3001');
  console.log('📚 API Documentation available at http://localhost:3001/docs');

  await app.listen(3001);
}
void bootstrap();
