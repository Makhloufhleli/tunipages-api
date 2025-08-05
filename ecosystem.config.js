const { argv } = require('yargs');

const { env } = argv;

// Accepted environment params.
const acceptedEnvs = ['develop', 'prod'];

// Function that validate if the param passed to the script is a valid environment.
function validateParams() {
  console.log(`Validating ecosystem params...`);
  if (!env) {
    console.log(`Error.  Please inform a valid environment: ${acceptedEnvs.join(', ')}.`);
    process.exit(1);
  }

  console.log(`Setting up environment: ${env}.`);

  if (!acceptedEnvs.includes(env)) {
    console.log(`Error. Wrong environment, choose one of those: ${acceptedEnvs.join(', ')}.`);
    process.exit(1);
  }
}

validateParams();

module.exports = {
  apps: [
    {
      name: `tunipages-api-${env}`,
      script: 'dist/main.js',
      args: `${env}`,
      instances: env === 'prod' ? 'max' : '3',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        SERVER_PORT: process.env.SERVER_PORT,
      },
    },
  ],
};
