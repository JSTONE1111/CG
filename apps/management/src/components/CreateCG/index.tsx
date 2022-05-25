import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik';
// import { toFormikValidationSchema } from 'zod-formik-adapter';
import moment from 'moment';
import TextField from '@mui/material/TextField';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import DateTimePicker from '@mui/lab/DateTimePicker';
import DateAdapter from '@mui/lab/AdapterMoment';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { Typography } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { FormValidationError } from '@commongood/shared/stores';
import {
  CreateCommonGoodForm,
  // CreateCommonGoodFormSchema,
} from '@commongood/shared/schema';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { TokenAmountField } from './TokenAmountField';
import { env } from '../../env';
import { SelectPledgeToken } from './SelectPledgeToken';
import { useAccountStore } from '../../context';
import { CreateCommonGoodStore } from '@commongood/shared/stores';

function useRouterQuery() {
  const { search } = useLocation();
  const query = React.useMemo(() => new URLSearchParams(search), [search]);
  return {
    judge: query.get('judge'),
  };
}

export const CreateCommonGood: React.VFC = observer(() => {
  const { judge } = useRouterQuery();
  const accountStore = useAccountStore();
  const { task, submit, result } = useLocalObservable(
    () =>
      new CreateCommonGoodStore(
        accountStore,
        {
          pinataApiKey: env.REACT_APP_PINATA_API_KEY,
          pinataSecretApiKey: env.REACT_APP_PINATA_SECRET_API_KEY,
        },
        env.REACT_APP_COMMON_GOOD_FACTORY_ADDRESS
      )
  );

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
        <Formik<CreateCommonGoodForm>
          initialValues={{
            owner: '',
            pledgeTokenAddress: env.defaultPledgeToken.address,
            processDueTime: moment().add(5, 'days').toDate(),
            minPledgeDueTime: moment().add(1, 'days').toDate(),
            minPledge: 0,
            judgeInfo: {
              address: judge || '',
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
            suggestedPledgeAmounts: env.defaultSuggestedAmount,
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
              pledgeToken: env.pledgeTokens.find(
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
                      <DateTimePicker
                        label="Min pledge due time"
                        clearable
                        disablePast
                        value={values.minPledgeDueTime}
                        onChange={(date) => {
                          setFieldValue('minPledgeDueTime', date, false);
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
                        value={values.processDueTime}
                        onChange={(date) => {
                          console.log(`setting date ${date}`);
                          setFieldValue('processDueTime', date, false);
                        }}
                        renderInput={(params) => <TextField {...params} />}
                      />
                      <ErrorMessage name="processDueTime" component="div" />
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
                        name="minPledge"
                        pledgeTokenAddress={values.pledgeTokenAddress}
                        value={values.minPledge}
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
