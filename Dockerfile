
#######--< BUILD FOR LOCAL DEVELOPMENT >--#######

FROM node:18-alpine As development

# Install pm2 globally
RUN yarn global add pm2@latest

# Create app directory
WORKDIR /usr/src/app

# Copy application dependency manifests to the container image.
# A wildcard is used to ensure copying both package.json AND package-lock.json (when available).
# Copying this first prevents re-running yarn install on every code change.
COPY --chown=node:node package*.json yarn.lock tsconfig.json tsconfig.build.json ecosystem.config.js google-credentials.json  ./

# Remove old node_modules directory.
RUN rm -rf node_modules

# Install app dependencies using the `yarn install --frozen-lockfile` command instead of `yarn install`
RUN yarn install --frozen-lockfile

# Build the application. This command is only used for local development.
RUN yarn build

# Bundle app source
COPY --chown=node:node . .

# Use the node user from the image (instead of the root user)
USER node


#######--< BUILD FOR LOCAL PRODUCTION >--#######

FROM node:18-alpine As build

WORKDIR /usr/src/app

COPY --chown=node:node package*.json yarn.lock  google-credentials.json ./

# In order to run `yarn run build` we need access to the Nest CLI.
# The Nest CLI is a dev dependency,
# In the previous development stage we ran `yarn install --frozen-lockfile` which installed all dependencies.
# So we can copy over the node_modules directory from the development image into this build image.
COPY --chown=node:node --from=development /usr/src/app/node_modules ./node_modules

COPY --chown=node:node . .

# Run the build command which creates the production bundle
RUN yarn build

# Set NODE_ENV environment variable
ENV NODE_ENV production

# Remove the node_modules directory to ensure that only the production dependencies are installed.
RUN rm -rf node_modules

# Running `yarn install --frozen-lockfile` removes the existing node_modules directory.
# Passing in --only=production ensures that only the production dependencies are installed.
# This ensures that the node_modules directory is as optimized as possible.
RUN yarn install --frozen-lockfile --only=production && yarn cache clean --force

USER node


#######--< PRODUCTION >--#######
FROM node:18-alpine As production

# Install pm2 globally
RUN yarn global add pm2@latest

# Copy the bundled code from the build stage to the production image
COPY --chown=node:node --from=build /usr/src/app/node_modules ./node_modules
COPY --chown=node:node --from=build /usr/src/app/dist ./dist
COPY --chown=node:node package*.json ecosystem.config.js google-credentials.json ./
