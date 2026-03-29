import { Typography, Box } from '@mui/material';

export default function DashboardPage() {
  return (
    <Box>
      <Typography variant="h4" fontWeight={700}>
        Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" mt={1}>
        Selamat datang di TalentCore CMS Dashboard.
      </Typography>
    </Box>
  );
}
