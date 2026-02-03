import { Link } from 'react-router-dom';
import { Box, Container, Typography, Button } from '@mui/material';
import { Home, Search } from '@mui/icons-material';

const NotFound = () => {
    return (
        <Box
            sx={{
                minHeight: 'calc(100vh - 70px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
            className="hero-gradient"
        >
            <Container maxWidth="sm" sx={{ textAlign: 'center' }}>
                <Typography
                    variant="h1"
                    sx={{
                        fontSize: { xs: '6rem', md: '10rem' },
                        fontWeight: 800,
                        lineHeight: 1,
                        mb: 2,
                    }}
                    className="gradient-text"
                >
                    404
                </Typography>
                <Typography variant="h4" fontWeight={600} sx={{ mb: 2 }}>
                    Page Not Found
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 4 }}>
                    Oops! The page you're looking for doesn't exist or has been moved.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                    <Button
                        component={Link}
                        to="/"
                        variant="contained"
                        startIcon={<Home />}
                    >
                        Go Home
                    </Button>
                    <Button
                        component={Link}
                        to="/books"
                        variant="outlined"
                        startIcon={<Search />}
                    >
                        Browse Books
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default NotFound;
