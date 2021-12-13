#!/usr/bin/env bash

MNEMONIC="eight hurdle ball make sustain spin south alcohol grass prefer taste camp"
setupDir=build


if [ -d $setupDir ]; then 
    echo -e "build directory already exits, skipping ...\n"
else
    mkdir $setupDir    
    pushd $setupDir

    echo -e "Gnosis safe transaction service ...\n"
    git clone git@github.com:gnosis/safe-transaction-service.git
    pushd safe-transaction-service
    cp .env.dev .env
    sed -i.bak 's/-networkId 1337$/-networkId 1337 --mnemonic "'"${MNEMONIC}"'"/g' docker-compose.dev.yml
    popd

    echo -e "Gnosis safe contracts ...\n"
    git clone git@github.com:gnosis/safe-contracts.git
    pushd safe-contracts
    echo MNEMONIC="${MNEMONIC}" > .env
    echo NODE_URL="http://127.0.0.1:8545" >> .env
    yarn
    popd
fi
