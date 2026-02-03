import { Link } from 'react-router-dom';
import {
    Card,
    CardMedia,
    CardContent,
    CardActions,
    Typography,
    Chip,
    Box,
    Button,
    IconButton,
    Tooltip,
} from '@mui/material';
import {
    Edit,
    Delete,
    Visibility,
    Person,
} from '@mui/icons-material';

const BookCard = ({
    book,
    onDelete,
    showActions = false,
    showOwner = true,
}) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'available':
                return 'success';
            case 'lent':
                return 'warning';
            case 'unavailable':
                return 'error';
            default:
                return 'default';
        }
    };

    const getStatusLabel = (status) => {
        switch (status) {
            case 'available':
                return 'Available';
            case 'lent':
                return 'Lent Out';
            case 'unavailable':
                return 'Unavailable';
            default:
                return status;
        }
    };

    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Status Badge */}
            <Box sx={{ position: 'absolute', top: 12, right: 12, zIndex: 1 }}>
                <Chip
                    size="small"
                    label={getStatusLabel(book.status)}
                    color={getStatusColor(book.status)}
                    sx={{ fontWeight: 500 }}
                />
            </Box>

            {/* Cover Image */}
            <CardMedia
                component="img"
                height="280"
                image={book.coverImage || 'https://via.placeholder.com/300x400?text=No+Cover'}
                alt={book.title}
                sx={{
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                        transform: 'scale(1.05)',
                    },
                }}
            />

            {/* Content */}
            <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                        fontWeight: 600,
                        mb: 0.5,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        lineHeight: 1.3,
                    }}
                >
                    {book.title}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 1 }}
                >
                    by {book.author}
                </Typography>

                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
                    <Chip
                        size="small"
                        label={book.genre}
                        variant="outlined"
                        sx={{ fontSize: '0.75rem' }}
                    />
                </Box>

                {book.description && (
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                        }}
                    >
                        {book.description}
                    </Typography>
                )}

                {showOwner && book.owner && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1.5 }}>
                        <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">
                            {book.owner.name}
                        </Typography>
                    </Box>
                )}
            </CardContent>

            {/* Actions */}
            <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
                <Button
                    component={Link}
                    to={`/books/${book._id}`}
                    size="small"
                    startIcon={<Visibility />}
                    fullWidth={!showActions}
                >
                    View Details
                </Button>

                {showActions && (
                    <Box sx={{ ml: 'auto', display: 'flex', gap: 0.5 }}>
                        <Tooltip title="Edit">
                            <IconButton
                                component={Link}
                                to={`/edit-book/${book._id}`}
                                size="small"
                                sx={{ color: 'primary.main' }}
                            >
                                <Edit fontSize="small" />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                            <IconButton
                                size="small"
                                onClick={() => onDelete?.(book._id)}
                                sx={{ color: 'error.main' }}
                            >
                                <Delete fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </Box>
                )}
            </CardActions>
        </Card>
    );
};

export default BookCard;
