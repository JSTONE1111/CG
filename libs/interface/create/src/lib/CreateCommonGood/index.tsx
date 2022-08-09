import React, { SyntheticEvent, useEffect, useRef } from 'react';
import { Formik, Form, Field, useFormikContext, FieldAttributes } from 'formik';
import get from 'lodash/get';
import set from 'lodash/set';
import cloneDeep from 'lodash/cloneDeep';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import DateTimePicker from '@mui/lab/DateTimePicker';
import DateAdapter from '@mui/lab/AdapterMoment';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Box,
  Divider,
  FormControl,
  TextField,
  TextFieldProps,
} from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import { FormValidationError } from '@commongood/shared/stores';
import { CommonGoodCreatePayload } from '@commongood/shared/schema';
import { observer } from 'mobx-react-lite';
import InputAdornment from '@mui/material/InputAdornment';
import { useIsHydrated, useRootStore } from '@commongood/interface/components';
import { BigNumber, ethers } from 'ethers';
import * as SC from './styles';
import {
  DiscordIcon,
  NotionIcon,
  TelegramIcon,
  TwitterIcon,
  WebIcon,
} from '@commongood/interface/assets';
import moment from 'moment';
import { CreateProgressModal } from './CreateProgressModal';
import { useDisclosure } from '@chakra-ui/react';
import {
  CreateCgFormValues,
  CreateCommonGoodFormSchema,
} from './CreateCommonGoodFormSchema';
import { formatEth } from '@commongood/shared/utils';

type FormMilestone = {
  dueDate: moment.Moment;
  minRaisedAmount: string;
  fundReleaseAmount: string;
};

function MuiFormikField(props: FieldAttributes<any>) {
  const { errors, touched, submitCount } =
    useFormikContext<Record<string, unknown>>();
  const error = get(errors, props.name);
  const isTouched = get(touched, props.name);
  const shouldShowError = error != null && (isTouched || submitCount > 0);
  return (
    <Field
      error={shouldShowError}
      helperText={shouldShowError ? error : props.helperText}
      {...props}
    />
  );
}

function MuiTextFieldWithError(props: TextFieldProps & { name: string }) {
  const { errors, touched, submitCount } =
    useFormikContext<Record<string, unknown>>();
  const error = get(errors, props.name);
  const isTouched = get(touched, props.name);
  const shouldShowError = error != null && (isTouched || submitCount > 0);
  return (
    <SC.TextField
      error={shouldShowError}
      helperText={shouldShowError ? error : props.helperText}
      {...props}
    />
  );
}

export const CreateCommonGood: React.FC = observer(() => {
  const {
    createCommonGoodStore: { task, submit },
  } = useRootStore();
  const progressModalDisclosure = useDisclosure();
  const isHydrated = useIsHydrated();
  const mainPhotoInputRef = React.useRef<HTMLInputElement>(null);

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
      <SC.TitleHeader variant="h2">Create a Project</SC.TitleHeader>
      <Stack spacing={10} mb={16}>
        <Formik<CreateCgFormValues>
          initialValues={{
            title: '',
            tagline: '',
            team: {
              address: '',
            },
            notionUrl: '',
            discordUrl: '',
            websiteUrl: '',
            twitterUrl: '',
            telegramUrl: '',
            milestones: [
              {
                dueDate: moment().add(1, 'month'),
                minRaisedAmount: '1',
                fundReleaseAmount: '0',
              },
            ],
          }}
          validationSchema={toFormikValidationSchema(
            CreateCommonGoodFormSchema
          )}
          onSubmit={async (values, options) => {
            setSubmitting.current = options.setSubmitting;
            setFieldError.current = options.setFieldError;
            const {
              mainPhoto,
              discordUrl,
              twitterUrl,
              websiteUrl,
              telegramUrl,
              notionUrl,
              milestones,
              ...formValues
            } = values;
            const submitValues: Omit<CommonGoodCreatePayload, 'initiator'> = {
              ...formValues,
              photos: new Map(),
              links: new Map(),
              startDate: new Date(),
              milestones: milestones.map((milestone) => {
                const fundReleaseAmount = ethers.utils.parseEther(
                  milestone.fundReleaseAmount
                );
                const minRaisedAmount = ethers.utils.parseEther(
                  milestone.minRaisedAmount
                );
                return {
                  title: `Ξ ${milestone.minRaisedAmount} pledged`,
                  minRaisedAmount,
                  fundReleaseAmount,
                  dueDate: milestone.dueDate.toDate(),
                };
              }),
            };
            try {
              if (mainPhoto) {
                submitValues.photos.set('main', {
                  file: mainPhoto.file,
                });
              }
              if (discordUrl) {
                submitValues.links.set('discord', { url: discordUrl });
              }
              if (twitterUrl) {
                submitValues.links.set('twitter', { url: twitterUrl });
              }
              if (notionUrl) {
                submitValues.links.set('notion', { url: notionUrl });
              }
              if (telegramUrl) {
                submitValues.links.set('telegram', { url: telegramUrl });
              }
              if (websiteUrl) {
                submitValues.links.set('webpage', { url: websiteUrl });
              }
              console.log(submitValues);
              submit(submitValues);
              progressModalDisclosure.onOpen();
            } catch (err) {
              console.error(err);
            }
          }}
        >
          {({ values, setFieldValue, touched, setTouched, resetForm }) => {
            function handlePhotoChange(
              photoField: 'mainPhoto' | 'coverPhoto' | 'catalogPhoto'
            ) {
              return function (event: SyntheticEvent<HTMLInputElement>) {
                const file = event.currentTarget.files?.[0];
                if (file) {
                  setFieldValue(photoField, {
                    file,
                    previewUrl: URL.createObjectURL(file),
                  });
                }
              };
            }

            function getLastDistributionAmount() {
              try {
                const zeroBn = BigNumber.from(0);
                const allRaisedAmout = values.milestones.reduce(
                  (acc, milestone) => {
                    return acc.add(
                      ethers.utils.parseEther(milestone.minRaisedAmount)
                    );
                  },
                  zeroBn
                );
                const lastDistributionAmount = values.milestones.reduce(
                  (acc, milestone) => {
                    return acc.sub(
                      ethers.utils.parseEther(milestone.fundReleaseAmount)
                    );
                  },
                  allRaisedAmout
                );
                return formatEth(
                  lastDistributionAmount.lt(zeroBn)
                    ? zeroBn
                    : lastDistributionAmount,
                  {
                    precision: 4,
                  }
                ).formattedETHAmount;
              } catch (e) {
                return '';
              }
            }

            return (
              <Form>
                <Stack spacing={8}>
                  <Box>
                    <SC.FormSectionTitle>
                      Project Introduction
                    </SC.FormSectionTitle>
                    <Grid container spacing={8}>
                      <Grid item xs={12} md={6}>
                        <Stack spacing={6}>
                          <FormControl fullWidth>
                            <Box position="relative">
                              <MuiFormikField
                                as={SC.TextField}
                                label="Project Name"
                                name="title"
                                fullWidth
                                maxRows={1}
                              />
                              <SC.TaCharacterCount>
                                {values.title?.length || 0} / 15
                              </SC.TaCharacterCount>
                            </Box>
                          </FormControl>
                          <FormControl fullWidth>
                            <Box position="relative">
                              <MuiFormikField
                                as={SC.TextField}
                                label="Tagline"
                                name="tagline"
                                fullWidth
                                multiline
                                minRows={1}
                              />
                              <SC.TaCharacterCount>
                                {values.tagline?.length || 0} / 60
                              </SC.TaCharacterCount>
                            </Box>
                          </FormControl>
                          <FormControl>
                            <input
                              type="file"
                              style={{ display: 'none' }}
                              ref={mainPhotoInputRef}
                              accept="image/*"
                              onChange={handlePhotoChange('mainPhoto')}
                            />
                            {values.mainPhoto ? (
                              <>
                                <SC.MainImagePreview
                                  src={values.mainPhoto.previewUrl}
                                />
                                <SC.LinkButton
                                  onClick={() => {
                                    mainPhotoInputRef.current?.click?.();
                                  }}
                                >
                                  Change Photo
                                </SC.LinkButton>
                              </>
                            ) : (
                              <SC.LinkButton
                                onClick={() => {
                                  mainPhotoInputRef.current?.click?.();
                                }}
                              >
                                + Add Photo
                              </SC.LinkButton>
                            )}
                          </FormControl>
                        </Stack>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <Stack spacing={6}>
                          <FormControl fullWidth>
                            <MuiFormikField
                              as={SC.TextField}
                              label="Project Website"
                              name="websiteUrl"
                              fullWidth
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <WebIcon />
                                  </InputAdornment>
                                ),
                              }}
                              variant="standard"
                            />
                          </FormControl>
                          <FormControl fullWidth>
                            <MuiFormikField
                              as={SC.TextField}
                              label="DAO Notion"
                              name="notionUrl"
                              fullWidth
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <NotionIcon />
                                  </InputAdornment>
                                ),
                              }}
                              variant="standard"
                            />
                          </FormControl>
                          <FormControl fullWidth>
                            <MuiFormikField
                              as={SC.TextField}
                              label="Project Twitter"
                              name="twitterUrl"
                              fullWidth
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <TwitterIcon />
                                  </InputAdornment>
                                ),
                              }}
                              variant="standard"
                            />
                          </FormControl>
                          <FormControl fullWidth>
                            <MuiFormikField
                              as={SC.TextField}
                              label="Discord"
                              name="discordUrl"
                              fullWidth
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <DiscordIcon />
                                  </InputAdornment>
                                ),
                              }}
                              variant="standard"
                            />
                          </FormControl>
                          <FormControl fullWidth>
                            <MuiFormikField
                              as={SC.TextField}
                              label="Telegram"
                              name="telegramUrl"
                              fullWidth
                              InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <TelegramIcon />
                                  </InputAdornment>
                                ),
                              }}
                              variant="standard"
                            />
                          </FormControl>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>
                  <Divider />
                  <Box>
                    <Grid container spacing={8}>
                      <Grid item xs={12} md={6}>
                        <Stack spacing={6}>
                          <FormControl fullWidth>
                            <MuiFormikField
                              as={SC.TextField}
                              label="Team Address"
                              name="team.address"
                              fullWidth
                            />
                          </FormControl>
                        </Stack>
                      </Grid>
                    </Grid>
                  </Box>
                  <Divider />
                  <Box>
                    <SC.FormSectionTitle>
                      Milestones Table{' '}
                      <SC.FormSectionTitleExtra>
                        (Min 1 Milestone)
                      </SC.FormSectionTitleExtra>
                    </SC.FormSectionTitle>
                    <Grid container spacing={8}>
                      <Grid item xs={12}>
                        <TableContainer>
                          <Table
                            sx={{ minWidth: 650 }}
                            aria-label="simple table"
                          >
                            <TableHead>
                              <TableRow>
                                <TableCell style={{ width: '26%' }}>
                                  Fundraising (accumulative)
                                </TableCell>
                                <TableCell style={{ width: '37%' }}>
                                  {`Due Date (According to the creator's time zone)`}
                                </TableCell>
                                <TableCell
                                  align="right"
                                  style={{ width: '37%' }}
                                >
                                  Funds release to team upon milestone success
                                </TableCell>
                                <TableCell
                                  align="right"
                                  style={{ minWidth: '75px' }}
                                />
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {values.milestones.map((milestone, index) => {
                                const isLastMilestone =
                                  index === values.milestones.length - 1;
                                return (
                                  <TableRow
                                    key={index}
                                    sx={{
                                      verticalAlign: 'baseline',
                                      '&:last-child td, &:last-child th': {
                                        border: 0,
                                      },
                                    }}
                                  >
                                    <TableCell component="th" scope="row">
                                      <MuiFormikField
                                        name={`milestones[${index}].minRaisedAmount`}
                                        as={SC.TextField}
                                        label="Fundraising Amount"
                                        value={milestone.minRaisedAmount}
                                        fullWidth
                                      />
                                    </TableCell>
                                    <TableCell>
                                      <DateTimePicker
                                        label="Due Date"
                                        clearable
                                        disablePast
                                        value={
                                          isHydrated ? milestone.dueDate : null
                                        }
                                        onChange={(date) => {
                                          const newTouched = cloneDeep(touched);
                                          set(
                                            newTouched,
                                            `milestones[${index}].dueDate`,
                                            true
                                          );
                                          setTouched(newTouched, false);
                                          setFieldValue(
                                            `milestones[${index}].dueDate`,
                                            date,
                                            true
                                          );
                                        }}
                                        renderInput={({ error, ...params }) => {
                                          return (
                                            <MuiTextFieldWithError
                                              name={`milestones[${index}].dueDate`}
                                              fullWidth
                                              {...params}
                                            />
                                          );
                                        }}
                                      />
                                    </TableCell>
                                    <TableCell align="right">
                                      <MuiFormikField
                                        name={`milestones[${index}].fundReleaseAmount`}
                                        as={SC.TextField}
                                        label="Fund Release Amount"
                                        value={
                                          isLastMilestone
                                            ? getLastDistributionAmount()
                                            : milestone.fundReleaseAmount
                                        }
                                        disabled={isLastMilestone}
                                        fullWidth
                                      />
                                    </TableCell>
                                    <TableCell>
                                      {values.milestones.length > 1 && (
                                        <IconButton
                                          onClick={() => {
                                            const newMilestonesValue =
                                              values.milestones.filter(
                                                (_, i) => i !== index
                                              );
                                            setFieldValue(
                                              `milestones`,
                                              newMilestonesValue
                                            );
                                          }}
                                        >
                                          <ClearIcon color="primary" />
                                        </IconButton>
                                      )}
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      </Grid>
                      <Grid item>
                        <SC.LinkButton
                          as="button"
                          // @ts-expect-error type is not in props but it's still passed to the button element
                          type="button"
                          onClick={() => {
                            let prevMinRaisedAmount: BigNumber | null;
                            try {
                              prevMinRaisedAmount =
                                values.milestones.length > 0
                                  ? ethers.utils.parseEther(
                                      values.milestones[
                                        values.milestones.length - 1
                                      ].minRaisedAmount
                                    )
                                  : null;
                            } catch (err) {
                              prevMinRaisedAmount = null;
                            }
                            const newMilestone: FormMilestone = {
                              // Add 1 month between milestones by default
                              dueDate: moment().add(
                                values.milestones.length + 1,
                                'months'
                              ),
                              fundReleaseAmount: '0',
                              minRaisedAmount: prevMinRaisedAmount
                                ? formatEth(
                                    prevMinRaisedAmount.add(
                                      ethers.utils.parseEther('1')
                                    ),
                                    { adjustedPrecision: false }
                                  ).formattedETHAmount || '1'
                                : '1',
                            };
                            setFieldValue(
                              'milestones',
                              values.milestones.concat([newMilestone])
                            );
                          }}
                        >
                          + Add Milestone
                        </SC.LinkButton>
                      </Grid>
                    </Grid>
                  </Box>
                </Stack>
                <Box display="flex" justifyContent="center" mt={8}>
                  <SC.SubmitButton
                    type="submit"
                    disabled={task.isLoading}
                    variant="contained"
                    loading={task.isLoading}
                  >
                    Submit
                  </SC.SubmitButton>
                  <CreateProgressModal
                    isOpen={progressModalDisclosure.isOpen}
                    onClose={() => {
                      if (task.isLoading) {
                        return;
                      }
                      if (task.isSuccess) {
                        resetForm();
                      }
                      progressModalDisclosure.onClose();
                    }}
                  />
                </Box>
              </Form>
            );
          }}
        </Formik>
      </Stack>
    </LocalizationProvider>
  );
});
