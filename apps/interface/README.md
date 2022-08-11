# Deploy

``` bash
yarn start interface --force
```

## Commands

- `sync-netlify-env`

  Run: `yarn nx run interface:sync-netlify-env`
  
  Description: Syncs the app default environment variables with Netlify. This will merge the environment variables with the ones in Netlify.

  Instructions:

  1. Install Netlify CLI globally
  2. Use `netlify link` to link to the netlify interface site
  3. Open `apps/interface/netlifyEnv.js` and modify the blacklist variable to ignore any environment variables that shouldn't be synced
  4. Run the command
