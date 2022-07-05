import React, { useEffect, useRef } from 'react';
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik';
import TextField from '@mui/material/TextField';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import DateTimePicker from '@mui/lab/DateTimePicker';
import DateAdapter from '@mui/lab/AdapterMoment';
import moment from 'moment';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { Typography } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { FormValidationError } from '@commongood/shared/stores';
import {
  CreateCommonGoodForm,
  defaultPledgeToken,
  pledgeTokens,
} from '@commongood/shared/schema';
import { observer } from 'mobx-react-lite';
import { TokenAmountField } from './TokenAmountField';
import { SelectPledgeToken } from './SelectPledgeToken';
import { useRootStore } from '@commongood/interface/components';

export const CreateCommonGood: React.VFC = observer(() => {
  const {
    createCommonGoodStore: { task, submit, result },
  } = useRootStore();

  const setFieldError = useRef<(field: string, message: string) => void>();
  useEffect(() => {
    if (task.error && setFieldError.current) {
      if (task.error instanceof FormValidationError) {
        setFieldError.current(task.error.path, task.error.innerMessage);
      } else {
        console.error(task.error);
      }
    }
  }, [task.error]);

  const setSubmitting = useRef<(newValue: boolean) => void>();
  return (
    <LocalizationProvider dateAdapter={DateAdapter}>
      <Typography variant="h2">Create Common Good</Typography>
      <Stack spacing={10}>
        <Formik<
          Omit<CreateCommonGoodForm, 'verdictDueAt' | 'fundingDueAt'> & {
            verdictDueAt: moment.Moment;
            fundingDueAt: moment.Moment;
          }
        >
          initialValues={{
            pledgeTokenAddress: defaultPledgeToken.address,
            verdictDueAt: moment().add(5, 'days'),
            fundingDueAt: moment().add(1, 'days'),
            minPledgeAmount: 0,
            judge: {
              address: '', //TODO: use account connection address as default
              info: '',
            },
            initiator: {
              address: '',
              info: '',
            },
            title: '',
            description: '',
            objectives: '',
            projectChannel: '',
            suggestedPledgeAmounts: ['1', '10', '100', '200', '500', '1000'],
          }}
          // TODO: test validation
          // validationSchema={toFormikValidationSchema(
          //   CreateCommonGoodFormSchema
          // )}
          onSubmit={async (values, options) => {
            setSubmitting.current = options.setSubmitting;
            setFieldError.current = options.setFieldError;
            submit({
              ...values,
              verdictDueAt: values.verdictDueAt.toDate(),
              fundingDueAt: values.fundingDueAt.toDate(),
              pledgeToken: pledgeTokens.find(
                (pt) => pt.address === values.pledgeTokenAddress
              )!,
            });
          }}
        >
          {({ values, setFieldValue, isSubmitting, isValid, dirty }) => (
            <Form>
              <Grid container spacing={8}>
                <Grid item xs={6}>
                  <Stack spacing={2}>
                    <h3>Contract data</h3>
                    <div>
                      <Field
                        name="judge.address"
                        as={TextField}
                        label="Judge"
                        fullWidth
                      />
                      <ErrorMessage name="judge.address" component="div" />
                    </div>
                    <div>
                      <Field
                        name="operator.address"
                        as={TextField}
                        label="Operator Address"
                        fullWidth
                      />
                      <ErrorMessage name="operator.address" component="div" />
                    </div>
                    <div>
                      <DateTimePicker
                        label="Min pledge due time"
                        clearable
                        disablePast
                        value={values.fundingDueAt}
                        onChange={(date) => {
                          setFieldValue('fundingDueAt', date, false);
                        }}
                        renderInput={(params) => <TextField {...params} />}
                      />
                      <ErrorMessage name="fundingDueAt" component="div" />
                    </div>
                    <div>
                      <DateTimePicker
                        label="Process due time"
                        clearable
                        disablePast
                        value={values.verdictDueAt}
                        onChange={(date) => {
                          console.log(`setting date ${date}`);
                          setFieldValue('verdictDueAt', date, false);
                        }}
                        renderInput={(params) => <TextField {...params} />}
                      />
                      <ErrorMessage name="verdictDueAt" component="div" />
                    </div>
                    <div>
                      <Field
                        component={SelectPledgeToken}
                        label="Pledge Token"
                        name="pledgeTokenAddress"
                        fullWidth
                      />
                      <ErrorMessage name="pledgeTokenAddress" component="div" />
                    </div>
                    <div>
                      <Field
                        as={TokenAmountField}
                        label="Min pledge"
                        name="minPledgeAmount"
                        pledgeTokenAddress={values.pledgeTokenAddress}
                        value={values.minPledgeAmount}
                      />
                      <ErrorMessage name="minPledgeAmount" component="div" />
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
                        name="title"
                        fullWidth
                      />
                      <ErrorMessage name="title" component="div" />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Description"
                        name="description"
                        fullWidth
                        multiline
                        minRows={3}
                      />
                      <ErrorMessage name="description" component="div" />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Objectives"
                        name="objectives"
                        fullWidth
                        multiline
                        minRows={3}
                      />
                      <ErrorMessage name="objectives" component="div" />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Initiator Info"
                        name="initiator.info"
                        fullWidth
                        multiline
                        minRows={3}
                      />
                      <ErrorMessage name="initiator.info" component="div" />
                    </div>
                    <div>
                      <Field
                        as={TextField}
                        label="Project Channel"
                        name="projectChannel"
                        fullWidth
                      />
                      <ErrorMessage name="projectChannel" component="div" />
                    </div>
                    <Typography variant="h6">
                      Suggested Pledge Amounts
                    </Typography>
                    <FieldArray
                      name="suggestedPledgeAmounts"
                      render={() => {
                        return (
                          <Grid container columns={16} rowSpacing={2}>
                            {(values.suggestedPledgeAmounts || []).map(
                              (value, index) => (
                                <Grid item xs={8} key={index}>
                                  <div>
                                    <Field
                                      as={TokenAmountField}
                                      label={`Amount ${index + 1}`}
                                      name={`suggestedPledgeAmounts.${index}`}
                                      pledgeTokenAddress={
                                        values.pledgeTokenAddress
                                      }
                                      value={value}
                                    />
                                    <ErrorMessage
                                      name={`suggestedPledgeAmounts.${index}`}
                                      component="div"
                                    />
                                  </div>
                                </Grid>
                              )
                            )}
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
        {result && <div>{result}</div>}
      </Stack>
    </LocalizationProvider>
  );
});
