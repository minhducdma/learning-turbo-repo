import { pascalCase } from 'change-case';
import { resolveRefs } from 'json-refs';
import { JsonSchema, jsonSchemaToZod } from 'json-schema-to-zod';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { parse } from 'yaml';

interface IOpenApiSpec {
  components?: {
    schemas?: Record<string, JsonSchema>;
  };
  paths?: {
    [path: string]:
      | {
          parameters?: Array<{
            name: string;
            in: 'query' | 'header' | 'path' | 'cookie';
            schema?: JsonSchema;
          }>;
        }
      | {
          [method: string]: {
            operationId?: string;
            requestBody?: {
              content?: {
                [mediaType: string]: {
                  schema?: JsonSchema;
                };
              };
            };
            responses?: {
              [statusCode: string]: {
                content?: {
                  [mediaType: string]: {
                    schema?: JsonSchema;
                  };
                };
              };
            };
            parameters?: JsonSchema;
          };
        };
  };
}

export const main = async (): Promise<void> => {
  const openApiSpecsDir = path.resolve(
    fileURLToPath(new URL('../../..', import.meta.url)),
    'specs'
  );
  const specsPath = path.join(openApiSpecsDir, 'api.yaml');
  console.log(`⏳ Generating from ${specsPath}...`);
  const specs = parse(readFileSync(specsPath, 'utf8'));
  const resolved = await resolveRefs(specs);
  const resolvedSpecs = resolved.resolved as IOpenApiSpec;
  const statements: ts.Statement[] = [];
  const generatedSchemas = new Set<string>(); // Track generated schema names

  // Generate Zod schemas from OpenAPI components.schemas
  const schemas = resolvedSpecs.components?.schemas;
  if (schemas) {
    const schemaEntries = Object.entries(schemas);
    for (const [key, value] of schemaEntries) {
      const schemaName = 'z' + pascalCase(key);
      if (!generatedSchemas.has(schemaName)) {
        generatedSchemas.add(schemaName);
        const zodSchema = jsonSchemaToZod(value as Record<string, unknown>);
        statements.push(
          ts.factory.createVariableStatement(
            [ts.factory.createModifier(ts.SyntaxKind.ExportKeyword)],
            ts.factory.createVariableDeclarationList(
              [
                ts.factory.createVariableDeclaration(
                  schemaName,
                  undefined,
                  undefined,
                  ts.factory.createIdentifier(zodSchema)
                ),
              ],
              ts.NodeFlags.Const
            )
          )
        );
      }
    }
  }

  // Generate Zod schemas from OpenAPI paths
  const paths = resolvedSpecs.paths;
  if (paths) {
    const pathEntries = Object.values(paths);
    for (const methods of pathEntries) {
      for (const [method, operation] of Object.entries(methods)) {
        if (method === 'parameters') {
          continue;
        }
        if (typeof operation === 'object' && operation !== null) {
          const operationId = operation.operationId;
          if (operationId) {
            // Generate request body schemas
            const bodyContent = Object.values(
              operation.requestBody?.content ?? {}
            )[0] as {
              schema?: JsonSchema;
            };
            const requestBody = bodyContent?.schema;
            if (requestBody) {
              const schemaName = 'z' + pascalCase(operationId) + 'Request';
              if (!generatedSchemas.has(schemaName)) {
                generatedSchemas.add(schemaName);
                const zodSchema = jsonSchemaToZod(
                  requestBody as Record<string, unknown>
                );
                statements.push(
                  ts.factory.createVariableStatement(
                    [ts.factory.createModifier(ts.SyntaxKind.ExportKeyword)],
                    ts.factory.createVariableDeclarationList(
                      [
                        ts.factory.createVariableDeclaration(
                          schemaName,
                          undefined,
                          undefined,
                          ts.factory.createIdentifier(zodSchema)
                        ),
                      ],
                      ts.NodeFlags.Const
                    )
                  )
                );
              }
            }

            // Generate query parameters schemas
            const parameters = operation.parameters;
            if (Array.isArray(parameters) && parameters.length > 0) {
              const schemaName = 'z' + pascalCase(operationId) + 'QueryParams';
              if (!generatedSchemas.has(schemaName)) {
                generatedSchemas.add(schemaName);
                const requiredParams = new Set<string>();
                const properties: Record<string, JsonSchema> = {};
                for (const param of parameters) {
                  if (param.schema) {
                    properties[param.name] = param.schema;
                    if (param.required) {
                      requiredParams.add(param.name);
                    }
                  }
                }
                const zodSchema = jsonSchemaToZod({
                  type: 'object',
                  properties,
                  required: Array.from(requiredParams),
                });
                statements.push(
                  ts.factory.createVariableStatement(
                    [ts.factory.createModifier(ts.SyntaxKind.ExportKeyword)],
                    ts.factory.createVariableDeclarationList(
                      [
                        ts.factory.createVariableDeclaration(
                          schemaName,
                          undefined,
                          undefined,
                          ts.factory.createIdentifier(zodSchema)
                        ),
                      ],
                      ts.NodeFlags.Const
                    )
                  )
                );
              }
            }

            // Generate responses schema
            // Get all success responses (200, 201, etc.)
            const successResponse = Object.entries(
              operation.responses ?? {}
            ).find(([statusCode]) => statusCode.startsWith('2')) as unknown as [
              string,
              { content?: Record<string, { schema?: JsonSchema }> },
            ];
            const response =
              Object.values(successResponse?.[1]?.content ?? {})[0] ?? {};
            if (response) {
              const schemaName = 'z' + pascalCase(operationId) + 'Response';
              if (!generatedSchemas.has(schemaName)) {
                generatedSchemas.add(schemaName);
                const zodSchema = response.schema
                  ? jsonSchemaToZod(response.schema as Record<string, unknown>)
                  : 'z.void()';
                statements.push(
                  ts.factory.createVariableStatement(
                    [ts.factory.createModifier(ts.SyntaxKind.ExportKeyword)],
                    ts.factory.createVariableDeclarationList(
                      [
                        ts.factory.createVariableDeclaration(
                          schemaName,
                          undefined,
                          undefined,
                          ts.factory.createIdentifier(zodSchema)
                        ),
                      ],
                      ts.NodeFlags.Const
                    )
                  )
                );
              }
            }
          }
        }
      }
    }
  }

  const file = ts.factory.createSourceFile(
    [
      ts.factory.createImportDeclaration(
        undefined,
        ts.factory.createImportClause(
          false,
          undefined,
          ts.factory.createNamedImports([
            ts.factory.createImportSpecifier(
              false,
              undefined,
              ts.factory.createIdentifier('z')
            ),
          ])
        ),
        ts.factory.createStringLiteral('zod'),
        undefined
      ),
      ...statements,
    ],
    ts.factory.createToken(ts.SyntaxKind.EndOfFileToken),
    ts.NodeFlags.None
  );

  const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
  const result = printer.printFile(file);
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const filePath = path.join(currentDir, '../src/generated/schemas.gen.ts');
  const dirPath = path.dirname(filePath);
  mkdirSync(dirPath, { recursive: true });
  writeFileSync(filePath, result, {
    encoding: 'utf8',
    flag: 'w',
  });
  console.log(`🚀 Done! Your output is in  ${filePath}`);
};

main().catch((error: Error) => {
  console.error('❌ Error generating Zod schemas:', error);
  process.exit(1);
});
