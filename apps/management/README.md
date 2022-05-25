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

## Serving locally

Build and serve locally

```shell
yarn start management
```
