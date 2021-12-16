#!/usr/bin/env bash

set -o nounset \
    -o errexit \
    -o pipefail \
#    -o xtrace

setupDir=build


if [ -d $setupDir ]; then 
    pushd $setupDir/safe-transaction-service
    echo -e "Starting safe transaction service"
    docker-compose -f docker-compose.yml -f docker-compose.dev.yml up -d
    popd

    sleep 10

    pushd $setupDir/safe-contracts
    echo -e "Deploying safe contracts"
    DEPLOYMENT=$(yarn deploy custom)
    REACT_APP_SAFE_PROXY=$(echo -e "${DEPLOYMENT}" | grep '"GnosisSafeProxyFactory"' | awk -F 'at' '{print $2}' | cut -d' ' -f2)
    REACT_APP_SAFE_MASTER_COPY=$(echo -e "${DEPLOYMENT}"| grep '"GnosisSafe"' | awk -F 'at' '{print $2}' | cut -d' ' -f2)
    REACT_APP_SAFE_MULTI_SEND=$(echo -e "${DEPLOYMENT}" | grep '"MultiSend"' | awk -F 'at' '{print $2}' | cut -d' ' -f2)
    echo -e "REACT_APP_SAFE_PROXY ${REACT_APP_SAFE_PROXY}"
    echo -e "REACT_APP_SAFE_MASTER_COPY ${REACT_APP_SAFE_MASTER_COPY}"
    echo -e "REACT_APP_SAFE_MULTI_SEND ${REACT_APP_SAFE_MULTI_SEND}"
    
    popd

    pushd ../cg-contract
    echo -e "Deploying CG contracts"
    DEPLOYMENT=$(yarn deploy:local)
    REACT_APP_COMMON_GOOD_FACTORY_ADDRESS=$(echo -e "${DEPLOYMENT}" | grep 'REACT_APP_COMMON_GOOD_FACTORY_ADDRESS' | cut -d'=' -f2)
    REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS=$(echo -e "${DEPLOYMENT}" | grep 'REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS' | cut -d'=' -f2)
    popd

    cat > env.client << EOD
REACT_APP_SAFE_SERVICE_URL=http://localhost:8000
REACT_APP_API_URL=http://localhost:8001
REACT_APP_COMMON_GOOD_FACTORY_ADDRESS=$REACT_APP_COMMON_GOOD_FACTORY_ADDRESS
REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS=$REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS
REACT_APP_SAFE_PROXY=$REACT_APP_SAFE_PROXY
REACT_APP_SAFE_MASTER_COPY=$REACT_APP_SAFE_MASTER_COPY
REACT_APP_SAFE_MULTI_SEND=$REACT_APP_SAFE_MULTI_SEND
EOD

    echo -e "Starting CG servics ..."
    docker-compose -f docker-compose.yml up -d

    echo -e "Done!"
else
    echo -e "build directory doest exit, run setup.sh ...\n"
fi




