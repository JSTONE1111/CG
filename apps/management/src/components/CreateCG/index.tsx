import React, { useState } from 'react';
import {
  Formik,
  Form,
  Field,
  FieldArray,
  ErrorMessage,
  FormikHelpers,
} from 'formik';
import moment from 'moment';
import { ethers } from 'ethers';
import { CGCreateData } from '../../api/types';
import { newCommonGood } from '../../api/CommonGood';
import { deployCommonGood } from '../../api/Web3';
import PledgeTokenAbi from '../../artifacts/PledgeToken.abi.json';
import TextField from '@mui/material/TextField';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import DateTimePicker from '@mui/lab/DateTimePicker';
import DateAdapter from '@mui/lab/AdapterMoment';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { useWeb3Context } from '../../context/Web3Context';
import { env } from '../../env';
import { Typography } from '@mui/material';
import { useAccount } from '../../context/AccountContext';
import LoadingButton from '@mui/lab/LoadingButton';
import { TokenAmountField } from '../TokenAmountField';

const COMMON_GOOD_FACTORY_ADDRESS = env.REACT_APP_COMMON_GOOD_FACTORY_ADDRESS;
const PLEDGE_TOKEN_ADDRESS = env.REACT_APP_COMMON_GOOD_PLEDGE_TOKEN_ADDRESS;

const validAddress = (address: string): boolean =>
  /^0x[a-fA-F0-9]{40}$/i.test(address);

export const CreateCG: React.VFC = () => {
  const web3Context = useWeb3Context();
  const signer = web3Context.state.signer as ethers.providers.JsonRpcSigner;

  const [result, setResult] = useState('');
  const account = useAccount().account || '';
  const provider = web3Context.state.ethersAdapter?.getProvider();

  const createCommonGood = async (
    data: CGCreateData,
    helpers: FormikHelpers<CGCreateData>
  ) => {
    if (!provider) return;
    const { setSubmitting, setFieldError } = helpers;
    try {
      const pledgeToken = new ethers.Contract(
        data.pledgeToken,
        PledgeTokenAbi,
        provider
      );
      const pledgeTokenDecimals = await pledgeToken.decimals();

      let minPledge: string;
      try {
        minPledge = ethers.utils
          .parseUnits(data.minPledge, pledgeTokenDecimals)
          .toString();
      } catch (err) {
        console.error(err);
        setFieldError('minPledge', 'Failed to parse input amount');
        return;
      }

      let suggestedPledgeAmounts: string[];
      try {
        suggestedPledgeAmounts = (data.metadata?.suggestedPledgeAmounts || [])
          .filter((amount) => !!amount)
          .map((amount, index) => {
            try {
              return ethers.utils
                .parseUnits(amount, pledgeTokenDecimals)
                .toString();
            } catch (err) {
              setFieldError(
                `metadata.suggestedPledgeAmounts.${index}`,
                'Failed to parse input amount'
              );
              throw err;
            }
          });
      } catch (err) {
        console.error(err);
        return;
      }

      const cgData = {
        ...data,
        minPledge,
        metadata: {
          ...data.metadata,
          suggestedPledgeAmounts,
        },
      };

      const address = await deployCommonGood(
        provider,
        signer,
        COMMON_GOOD_FACTORY_ADDRESS,
        cgData
      );
      const meta = await newCommonGood(address, cgData);
      if (!meta) {
        throw new Error('Error saving metadata');
      }
      setResult(`New CG deployed in address ${address}`);
    } catch (err) {
      if (err instanceof Error) {
        setResult(err.message);
      } else {
        setResult(`${err}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const initialValues: CGCreateData = {
    owner: account,
    conditionDataId:
      '0x0000000000000000000000000000000000000000000000000000000000000123',
    processDueTime: moment().add(5, 'days').unix(),
    minPledgeDueTime: moment().add(2, 'minutes').unix(),
    minPledge: '',
    judge: '',
    pledgeToken: PLEDGE_TOKEN_ADDRESS,
    metadata: {
      title: '',
      description: '',
      objectives: '',
      judgeInfo: [],
      projectChannel: '',
      initiatorInfo: '',
      suggestedPledgeAmounts: ['', '', '', '', '', ''],
    },
  };

  return (
    <LocalizationProvider dateAdapter={DateAdapter}>
      <Typography variant="h2">Create Common Good</Typography>
      <Stack spacing={10}>
        <Formik
          initialValues={initialValues}
          validate={(values) => {
            const errors = {} as CGCreateData;
            if (!values.judge) {
              errors.judge = 'Required';
            } else if (!validAddress(values.judge)) {
              errors.judge = 'Invalid judge address';
            }
            return errors;
          }}
          onSubmit={createCommonGood}
        >
          {({ values, setFieldValue, isSubmitting, isValid, dirty }) => (
            <Form>
              <Grid container spacing={8}>
                <Grid item xs={6}>
                  <Stack spacing={2}>
                    <h3>Contract data</h3>
                    <div>
                      <Field
                        name="judge"
                        as={TextField}
                        label="Judge"
                        fullWidth
                      />
                      <ErrorMessage name="judge" component="div" />
                    </div>
                    <div>
                      <DateTimePicker
                        label="Min pledge due time"
                        clearable
                        disablePast
                        value={moment.unix(values.minPledgeDueTime)}
                        onChange={(date) => {
                          console.log(`setting date ${date}`);
                          setFieldValue(
                            'minPledgeDueTime',
                            moment(date).unix(),
                            false
                          );
                        }}
                        renderInput={(params) => <TextField {...params} />}
                      />
                      <ErrorMessage name="minPledgeDueTime" component="div" />
                    </div>
                    <div>
                      <DateTimePicker
                        label="Process due time"
                        clearable
                        disablePast
                        value={moment.unix(values.processDueTime)}
                        onChange={(date) => {
                          console.log(`setting date ${date}`);
                          setFieldValue(
                            'processDueTime',
                            moment(date).unix(),
                            false
                          );
                        }}
                        renderInput={(params) => <TextField {...params} />}
                      />
                      <ErrorMessage name="processDueTime" component="div" />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Condition Data"
                        name="conditionDataId"
                        fullWidth
                      />
                      <ErrorMessage name="conditionDataId" component="div" />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Pledge Token"
                        name="pledgeToken"
                        fullWidth
                      />
                      <ErrorMessage name="pledgeToken" component="div" />
                    </div>
                    <div>
                      <Field
                        as={TokenAmountField}
                        label="Min pledge"
                        name="minPledge"
                        token={values.pledgeToken}
                      />
                      <ErrorMessage name="minPledge" component="div" />
                    </div>
                  </Stack>
                </Grid>
                <Grid item xs={6}>
                  <Stack spacing={2}>
                    <h2> Metadata</h2>
                    <div>
                      <Field
                        as={TextField}
                        label="Title"
                        name="metadata.title"
                        fullWidth
                      />
                      <ErrorMessage name="metadata.title" component="div" />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Description"
                        name="metadata.description"
                        fullWidth
                        multiline
                        minRows={3}
                      />
                      <ErrorMessage
                        name="metadata.description"
                        component="div"
                      />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Objectives"
                        name="metadata.objectives"
                        fullWidth
                        multiline
                        minRows={3}
                      />
                      <ErrorMessage
                        name="metadata.objectives"
                        component="div"
                      />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Initiator Info"
                        name="metadata.initiatorInfo"
                        fullWidth
                        multiline
                        minRows={3}
                      />
                      <ErrorMessage
                        name="metadata.initiatorInfo"
                        component="div"
                      />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Project Channel"
                        name="metadata.projectChannel"
                        fullWidth
                      />
                      <ErrorMessage
                        name="metadata.projectChannel"
                        component="div"
                      />
                    </div>
                    <Typography variant="h6">
                      Suggested Pledge Amounts
                    </Typography>
                    <FieldArray
                      name="metadata.suggestedPledgeAmounts"
                      render={() => {
                        return (
                          <Grid container columns={16} rowSpacing={2}>
                            {(
                              values.metadata?.suggestedPledgeAmounts || []
                            ).map((_, index) => {
                              return (
                                <Grid item xs={8} key={index}>
                                  <div>
                                    <Field
                                      as={TokenAmountField}
                                      label={`Amount ${index + 1}`}
                                      name={`metadata.suggestedPledgeAmounts.${index}`}
                                      token={values.pledgeToken}
                                    />
                                    <ErrorMessage
                                      name={`metadata.suggestedPledgeAmounts.${index}`}
                                      component="div"
                                    />
                                  </div>
                                </Grid>
                              );
                            })}
                          </Grid>
                        );
                      }}
                    />
                  </Stack>
                </Grid>
                <Grid item>
                  <LoadingButton
                    type="submit"
                    disabled={isSubmitting || !(isValid && dirty)}
                    variant="contained"
                    loading={isSubmitting}
                  >
                    Submit
                  </LoadingButton>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
        <div>{result}</div>
      </Stack>
    </LocalizationProvider>
  );
};
