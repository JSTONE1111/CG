import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik';
import moment from 'moment';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import DateTimePicker from '@mui/lab/DateTimePicker';
import DateAdapter from '@mui/lab/AdapterMoment';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { Typography } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import {
  useAccountStore,
  CreateCommonGoodStore,
  CreateCommonGoodForm,
} from '../../context';
import { observer } from 'mobx-react-lite';
import { TokenAmountField } from './TokenAmountField';
import { FormValidationError } from '../../errors';

const isValidAddress = (address: string): boolean =>
  /^0x[a-fA-F0-9]{40}$/i.test(address);

function useRouterQuery() {
  const { search } = useLocation();
  const query = React.useMemo(() => new URLSearchParams(search), [search]);
  return {
    judge: query.get('judge') || '',
  };
}

export const CreateCommonGood: React.VFC = observer(() => {
  const accountStore = useAccountStore();
  const createCommonGoodStore = React.useMemo(
    () =>
      accountStore.connection &&
      new CreateCommonGoodStore(accountStore.connection),
    [accountStore.connection]
  );
  return (
    (createCommonGoodStore && <CreateCG creator={createCommonGoodStore} />) ||
    null
  );
});

const CreateCG: React.VFC<{ creator: CreateCommonGoodStore }> = observer(
  ({ creator }) => {
    const { judge } = useRouterQuery();
    const SelectPledgeToken = useMemo(() => {
      const SelectComponent: React.VFC<{
        items: string[];
        field: unknown;
        form: unknown;
      }> = ({ field, form, ...props }) => {
        return (
          <Select {...field} {...props}>
            {creator.supportedPledgeToken
              .map(({ address }) => address)
              .map((address) => (
                <MenuItem key={address} value={address}>
                  {address}
                </MenuItem>
              ))}
          </Select>
        );
      };
      SelectComponent.displayName = 'SelectComponent';
      return SelectComponent;
    }, [creator.supportedPledgeToken]);

    return (
      <LocalizationProvider dateAdapter={DateAdapter}>
        <Typography variant="h2">Create Common Good</Typography>
        <Stack spacing={10}>
          <Formik
            initialValues={{
              ...creator.initialValues,
              ...(judge ? { judge } : {}),
            }}
            validate={(values) => {
              const errors = {} as CreateCommonGoodForm;
              if (!values.judge) {
                errors.judge = 'Required';
              } else if (!isValidAddress(values.judge)) {
                errors.judge = 'Invalid Address';
              }
              return errors;
            }}
            onSubmit={async (values, { setSubmitting, setFieldError }) => {
              await creator.submit(values);
              if (creator.error) {
                if (creator.error instanceof FormValidationError) {
                  setFieldError(creator.error.path, creator.error.innerMessage);
                } else {
                  console.error(creator.error);
                }
              }
              setSubmitting(false);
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
                          component={SelectPledgeToken}
                          label="Pledge Token"
                          name="pledgeTokenAddress"
                          fullWidth
                        />
                        <ErrorMessage
                          name="pledgeTokenAddress"
                          component="div"
                        />
                      </div>
                      <div>
                        <Field
                          as={TokenAmountField}
                          label="Min pledge"
                          name="minPledge"
                          pledgeTokenInfo={creator.getPledgeTokenInfo(
                            values.pledgeTokenAddress
                          )}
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
                              ).map((_, index) => (
                                <Grid item xs={8} key={index}>
                                  <div>
                                    <Field
                                      as={TokenAmountField}
                                      label={`Amount ${index + 1}`}
                                      name={`metadata.suggestedPledgeAmounts.${index}`}
                                      pledgeTokenInfo={creator.getPledgeTokenInfo(
                                        values.pledgeTokenAddress
                                      )}
                                    />
                                    <ErrorMessage
                                      name={`metadata.suggestedPledgeAmounts.${index}`}
                                      component="div"
                                    />
                                  </div>
                                </Grid>
                              ))}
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
          {creator.result && <div>{creator.result}</div>}
        </Stack>
      </LocalizationProvider>
    );
  }
);
