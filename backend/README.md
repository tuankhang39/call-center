npx typeorm-ts-node-commonjs migration:generate src/migrations/init -d src/data-source.ts
npx typeorm-ts-node-commonjs migration:run -d src/data-source.ts
npx typeorm-ts-node-commonjs migration:revert -d src/data-source.ts
npx typeorm-ts-node-commonjs migration:create src/migrations/manual
