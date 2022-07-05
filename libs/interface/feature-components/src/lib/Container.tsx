import { ContainerProps, Container, useTheme } from '@mui/material';

export function PrimaryContainer(props: ContainerProps) {
  const theme = useTheme();
  return (
    <Container
      maxWidth={false}
      sx={{
        maxWidth: '90em',
        px: {
          xs: theme.spacing(4),
          sm: theme.spacing(10),
          lg: theme.spacing(20),
        },
      }}
      {...props}
    />
  );
}
