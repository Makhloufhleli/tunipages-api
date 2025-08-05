import { SecuritySchemeObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';

export const OpenApiDocs = {
  AUTH: {
    LOGIN: {
      SUMMARY: 'Login a user (save a new device and returns access and refresh tokens)',
    },
    REGISTER: {
      SUMMARY: 'Save new user in the database',
    },
    LOGOUT: {
      SUMMARY: 'Expire refresh token and logout user',
    },
  },
};

export const swaggerConfig = {
  bearerAuthOptions: {
    type: 'http',
    scheme: 'bearer',
    bearerFormat: 'JWT',
    name: 'JWT',
    in: 'header',
  } as SecuritySchemeObject,
  TITLE: 'REST API for tendering management system',
  DESCRIPTION: `### 
  **REST** Routes is following REST standard (<a href="https://martinfowler.com/articles/richardsonMaturityModel.html">Richardson level 3</a>)
  
  <details><summary>Detailed specification</summary>
  <p>
  
  **List:**  <br/>
    - \`GET /<resources>/\`<br/><br/>
    &nbsp;&nbsp;&nbsp;**-** Get the list of all <**resources**> based on user role sent in JWT token.<br/>
    &nbsp;&nbsp;&nbsp;**-** Output a **404** if not found.<br/>
    &nbsp;&nbsp;&nbsp;**-** Output a **403** if token expired or invalid.<br/><br/><br/>

  **Detail:** <br/>
    - \`GET /<resources>/<resource_id>\`<br/><br/>
    &nbsp;&nbsp;&nbsp;**-** Get the detail for <**resources**> of id <**resource_id**><br/>
    &nbsp;&nbsp;&nbsp;**-** Output a **404** if not found<br/>
    &nbsp;&nbsp;&nbsp;**-** Output a **403** if The **current user** have no access to <**resource_id**><br/><br/><br/>
    
  
  **Creation / Edition / Replacement / Suppression:**<br/>
  &nbsp;&nbsp;&nbsp;- \`<METHOD>\` is:<br/>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- **POST** for creation<br/>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- **PATCH** for update (one or more fields)<br/>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- **PUT** for replacement (all fields, not used)<br/>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- **DELETE** for suppression (all fields, not used)<br/><br/><br/>
  &nbsp;&nbsp;&nbsp;- \`<METHOD> /<resources>/<resource_id>\`<br/><br/>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Create <**resources**> with id <**resource_id**><br/>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Output a **400** if <**resource_id**> conflicts with existing <**resources**><br/><br/>
  
  </p>
  </details>`,
  VERSION: process.env.API_VERSION as string,
  BASE_PATH: 'api',
  runnerProfilePictureUploadOptions: {
    schema: {
      type: 'object',
      properties: {
        upload: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  },
};
