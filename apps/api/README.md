# Common Good API



## Dependencies

- MongoDB
- Node provider for blockchain access



## Environment variables

The following environment variables are used:

| Variable                           |                                               |
| ---------------------------------- | --------------------------------------------- |
| `PORT`                             | Local port to listen on                       |
| `WEB3_NODE_PROVIDER`               | RPC provider endpoint                         |
| `MONGO_URL`                        | Connection string to MongoDB (metadata store) |
| `COMMON_GOOD_FACTORY_ADDRESS`      | Address of CG factory contract                |
| `COMMON_GOOD_PLEDGE_TOKEN_ADDRESS` | Address of ERC20 token used as pledge token   |
| `API_BASE_URL`                     | Base URL for API                              |



## Local development setup

### Install requirements with yarn
In the root of the monorepo.
```
yarn
```

### Configure local environment

Create an `.env.local` file with the following (replace addresses with deployed CG addresses)


```
PORT=8001
WEB3_NODE_PROVIDER=http://127.0.0.1:8545
MONGO_URL=mongodb://localhost:27017/commongood
COMMON_GOOD_FACTORY_ADDRESS=0x4a001F5E8863D56d1808DACC2bb526A0DC219276
COMMON_GOOD_PLEDGE_TOKEN_ADDRESS=0x000F9e4e3C3498Ab2715eD732D9d38D81fCd8320
```

### Run the service

```shell
yarn start api
```

### Run the serverless service with Netlify CLI

1. Install Netlify CLI

    ```shell
    npm install netlify-cli -g
    ```

2. Authenticate Netlify CLI

    ```shell
    netlify login
    ```

3. Link to the Netlify site

    Search for commongood-api.

    ```shell
    netlify link
    ```

4. Start local development server

    ```shell
    netlify dev
    ```

    The API will be listening on `http://localhost:8888/.netlify/functions/api/` and will use the same environment variables as the live site.


## Deployment

The API is deployed in Netlify as a [serverless function](https://docs.netlify.com/functions/overview/) in the [commongood-api site](https://app.netlify.com/sites/commongood-api).

Continuous Deployment is setup with Netlify and Github.

### Deploy to production

Push to the `main` branch

### Deploy previews

Create a Pull Request and the Netlify bot will add a comment with the URL of the preview API.
