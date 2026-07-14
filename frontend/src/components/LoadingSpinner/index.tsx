import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

type LoadingSpinnerProps = {
  minHeight?: number | string;
};

export function LoadingSpinner({ minHeight = 240 }: LoadingSpinnerProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight
      }}
    >
      <CircularProgress />
    </Box>
  );
}
