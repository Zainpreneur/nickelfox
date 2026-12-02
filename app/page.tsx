import { Box, Typography, Button } from '@mui/material'

export default function Home() {
  return (
    <Box sx={{ pt: 4, pb: 4 }}>
      <Typography variant="h4" sx={{ textAlign: 'center' }}>
        Nickelfox – Sales Dashboard (Next.js)
      </Typography>
      <Button variant="contained" sx={{ mx: 'auto', my: 2 }}>
        Open full dashboard
      </Button>
    </Box>
  )
}
