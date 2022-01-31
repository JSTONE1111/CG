# Common Good Client Application



## Environment variables

The following environment variables are used:

| Variable                           |                                               |
| ---------------------------------- | --------------------------------------------- |
| `PORT`                             | Local port to listen on                       |
| `WEB3_NODE_PROVIDER`               | RPC provider endpoint                         |
| `MONGO_URL`                        | Connection string to MongoDB (metadata store) |
| `COMMON_GOOD_FACTORY_ADDRESS`      | Address of CG factory contract                |
| `COMMON_GOOD_PLEDGE_TOKEN_ADDRESS` | Address of ERC20 token used as pledge token   |
| `REACT_APP_SAFE_SERVICE_URL` | Safe transaction service endpoint           |



The following environment variables are used for custom/development environments:

| Variable                     |                                             |
| ---------------------------- | ------------------------------------------- |
| `REACT_APP_SAFE_PROXY`       | Address of Gnosis safe proxy contract       |
| `REACT_APP_SAFE_MASTER_COPY` | Address of Gnosis safe master copy contract |
| `REACT_APP_SAFE_MULTI_SEND`  | Address of Gnosis safe multi send contract  |



## Serving locally

Example `.env` file for local development environment:

```
REACT_APP_API_URL=http://localhost:8001
REACT_APP_COMMON_GOOD_FACTORY_ADDRESS=0x4a001F5E8863D56d1808DACC2bb526A0DC219276
REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS=0x000F9e4e3C3498Ab2715eD732D9d38D81fCd8320

REACT_APP_SAFE_SERVICE_URL=http://localhost:8000
REACT_APP_SAFE_PROXY=0xE89ce3bcD35bA068A9F9d906896D3d03Ad5C30EC
REACT_APP_SAFE_MASTER_COPY=0xb4A7C7da1631CF60A2Cf23ABc86986f99a1A7f70
REACT_APP_SAFE_MULTI_SEND=0xA238CBeb142c10Ef7Ad8442C6D1f9E89e07e7761
```



Build and serve locally

```shell
yarn && yarn build && yarn start
```

## Deployment

The client is deployed in Netlify in the [commongood-front site](https://app.netlify.com/sites/commongood-front).

Continuous Deployment is setup with Netlify and Github.

### Deploy to production

Push to the `main` branch

### Deploy previews

Create a Pull Request and the Netlify bot will add a comment with the URL of the preview website.

The preview website will be connected to a preview deployment of the API.
