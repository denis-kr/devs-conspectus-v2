FROM node:24-alpine AS base
RUN npm install -g pnpm@12.10.1
WORKDIR /app

FROM base AS development-dependencies-env
COPY package.json pnpm-lock.yaml /app/
RUN pnpm install --frozen-lockfile --ignore-scripts

FROM base AS production-dependencies-env
COPY package.json pnpm-lock.yaml /app/
RUN pnpm install --frozen-lockfile --prod --ignore-scripts

FROM base AS build-env
COPY . /app/
COPY --from=development-dependencies-env /app/node_modules /app/node_modules
RUN pnpm run build

FROM base
COPY package.json pnpm-lock.yaml /app/
COPY --from=production-dependencies-env /app/node_modules /app/node_modules
COPY --from=build-env /app/build /app/build
# Markdown sources are read at request time by the loaders
COPY --from=build-env /app/posts /app/posts
CMD ["pnpm", "run", "start"]
