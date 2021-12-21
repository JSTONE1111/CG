import React, { useState } from 'react';
import { Link } from "react-router-dom";

import { Formik, Form, Field, ErrorMessage } from 'formik';
import moment from 'moment';
import ethers, {  } from 'ethers';
import { useWeb3Context } from '../context/Web3Context';
import { EthersAdapter } from '@gnosis.pm/safe-core-sdk';
import { CGCreateData } from 'api/types';
import { newCommonGood } from 'api/CommonGood';
import { deployCommonGood } from 'api/Web3';
import { env } from 'env';

const COMMON_GOOD_FACTORY_ADDRESS = env.REACT_APP_COMMON_GOOD_FACTORY_ADDRESS;

const validAddress = (address: string): boolean => /^0x[a-fA-F0-9]{40}$/i.test(address)

interface CreateCGProps {
    judge: string
}
export const CreateCG: React.VFC<CreateCGProps> =  (props) => {
    const [result, setResult] = useState('');
    const web3Context = useWeb3Context();
    const signer = web3Context.state.signer as ethers.providers.JsonRpcSigner;
    const account = web3Context.state.account;
    const ethersAdapter = web3Context.state.ethersAdapter as EthersAdapter;;
    const provider = ethersAdapter.getProvider();

    const createCommonGood = async (data: CGCreateData) => {
        try {
            const address = await deployCommonGood(provider, signer, COMMON_GOOD_FACTORY_ADDRESS, data);
            const meta = await newCommonGood(address, data);
            if (!meta) {
                throw new Error('Error saving metadata');
            }
            setResult(`New CG deployed in address ${address}`);
        } catch (err) {
            console.error(err);
            setResult(`${err}`);
        }
        
    }

    const initialValues: CGCreateData = {
        owner: account,
        conditionDataId: '0x0000000000000000000000000000000000000000000000000000000000000123',
        processDueTime: moment().add(5, "days").unix(),
        minPledgeDueTime: moment().add(2, "minutes").unix(),
        minPledge: 0,
        judge: props.judge,
        pledgeToken: '',
        metadata: {
            title: '',
            description: '',
            objectives: '',
            judgeInfo: [],
            projectChannel: ''
        }
    }

    return(
        <>
        <h1>Create Common Good</h1>
        <Formik
            initialValues={initialValues}
            validate={values => {
                const errors  = {} as CGCreateData;
                if (!values.judge) {
                    errors.judge = 'Required';
                } else if (
                    !validAddress(values.judge)
                ) {
                    errors.judge = 'Invalid judge address';
                }
                return errors;
            }}
            onSubmit={(values, { setSubmitting }) => {
                createCommonGood(values);
                setSubmitting(false);
            }}
            >
            {({ isSubmitting , isValid, dirty }) => (
                <Form>
                    <div>
                        Title: 
                        <Field name="metadata.title" />
                        <ErrorMessage name="metadata.title" component="div" />
                    </div>

                    <div>
                        Owner: {account}
                    </div>
                    <div>
                        Judge: 
                        <Field name="judge" />
                        <ErrorMessage name="judge" component="div" />
                    </div>
                    <div>
                        Min pledge: 
                        <Field name="minPledge" type="number"/>
                        <ErrorMessage name="minPledge" component="div" />
                    </div>
                    <div>
                        Min pledge due time: 
                        <Field name="minPledgeDueTime" type="date"/>
                        <ErrorMessage name="minPledgeDueTime" component="div" />
                    </div>
                    <div>
                        Process due time: 
                        <Field name="processDueTime" type="date"/>
                        <ErrorMessage name="processDueTime" component="div" />
                    </div>
                    <div>
                        Condition Data: 
                        <Field name="conditionDataId" />
                        <ErrorMessage name="conditionDataId" component="div" />
                    </div>
                    <div>
                        Pledge Token: 
                        <Field name="pledgeToken" />
                        <ErrorMessage name="pledgeToken" component="div" />
                    </div>

                    <button type="submit" disabled={isSubmitting || !(isValid && dirty)}>
                        Submit
                    </button>
                </Form>
            )}
            </Formik>
            <div>{result}</div>
            <Link to="/">Back</Link>
        </>
    );
};

