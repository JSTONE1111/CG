# Common Good Management Application

## Environment variables

The following environment variables are used:

| Variable                           |                                               |
| ---------------------------------- | --------------------------------------------- |
| `PORT`                             | Local port to listen on                       |
| `WEB3_NODE_PROVIDER`               | RPC provider endpoint                         |
| `MONGO_URL`                        | Connection string to MongoDB (metadata store) |
| `COMMON_GOOD_FACTORY_ADDRESS`      | Address of CG factory contract                |
| `COMMON_GOOD_PLEDGE_TOKEN_ADDRESS` | Address of ERC20 token used as pledge token   |
| `REACT_APP_SAFE_SERVICE_URL`       | Safe transaction service endpoint             |



The following environment variables are used for custom/development environments:

| Variable                     |                                             |
| ---------------------------- | ------------------------------------------- |
| `REACT_APP_SAFE_PROXY`       | Address of Gnosis safe proxy contract       |
| `REACT_APP_SAFE_MASTER_COPY` | Address of Gnosis safe master copy contract |
| `REACT_APP_SAFE_MULTI_SEND`  | Address of Gnosis safe multi send contract  |



## Serving locally

Build and serve locally

```shell
yarn start management
```





