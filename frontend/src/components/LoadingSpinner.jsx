import { Box, CircularProgress, Typography } from '@mui/material';

const LoadingSpinner = ({ fullScreen = false, message = 'Loading...' }) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                ...(fullScreen && {
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(15, 15, 35, 0.9)',
                    backdropFilter: 'blur(8px)',
                    zIndex: 9999,
                }),
                ...(!fullScreen && {
                    py: 8,
                }),
            }}
        >
            <Box
                sx={{
                    position: 'relative',
                    display: 'inline-flex',
                }}
            >
                <CircularProgress
                    size={60}
                    thickness={4}
                    sx={{
                        color: 'primary.main',
                    }}
                />
                <CircularProgress
                    size={60}
                    thickness={4}
                    sx={{
                        color: 'secondary.main',
                        position: 'absolute',
                        left: 0,
                        animationDuration: '800ms',
                        opacity: 0.3,
                    }}
                />
            </Box>
            <Typography
                variant="body1"
                color="text.secondary"
                sx={{ fontWeight: 500 }}
            >
                {message}
            </Typography>
        </Box>
    );
};

export default LoadingSpinner;
