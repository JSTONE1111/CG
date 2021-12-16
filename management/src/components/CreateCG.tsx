import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

import Button from 'react-bootstrap/Button';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import moment from 'moment';
import ethers, { BigNumber, Contract } from 'ethers';
import { useWeb3Context } from '../context/Web3Context';
import {deployNewSafe} from '../api/Safe';
import { EthersAdapter } from '@gnosis.pm/safe-core-sdk';
import {useSafeContext} from '../context/SafeContext';

export interface CreateCommonGoodInput {
	owner: string,
	conditionDataId: string,
	processDueTime: number,
	minPledgeDueTime: number,
	minPledge: number,
	judge: string,
}

const validAddress = (address: string): boolean => /^0x[a-fA-F0-9]{40}$/i.test(address)

interface CreateCGProps {
    judge: string
}
export const CreateCG: React.VFC<CreateCGProps> =  (props) => {
    const [numOwners, setNumOwners] = useState(0);
    const [formValue, setFormValue] = useState('');
    const [disabled, setDisabled] = useState(false);

    const web3Context = useWeb3Context();
    const signer = web3Context.state.signer as ethers.providers.JsonRpcSigner;
    const account = web3Context.state.account;
    const ethersAdapter = web3Context.state.ethersAdapter as EthersAdapter;;

    const safeContext = useSafeContext();
    const updateSafe = safeContext.updateSafe; 

    
    return(
        <>
        <h1>Create Common Good</h1>
        <Formik
            initialValues={{
                owner: account,
            	conditionDataId: '0x0000000000000000000000000000000000000000000000000000000000000123',
            	processDueTime: moment().add(5, "days").unix(),
	            minPledgeDueTime: moment().add(2, "minutes").unix(),
	            minPledge: 0,
	            judge: props.judge,
            }}
            validate={values => {
                const errors  = {} as CreateCommonGoodInput;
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
                setTimeout(() => {
                alert(JSON.stringify(values, null, 2));
                setSubmitting(false);
                }, 400);
            }}
            >
            {({ isSubmitting , isValid, dirty }) => (
                <Form>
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

                    <button type="submit" disabled={isSubmitting || !(isValid && dirty)}>
                        Submit
                    </button>
                </Form>
            )}
            </Formik>
            <Link to="/">Back</Link>
        </>
    );
};

