import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Button,
    Chip,
    Avatar,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Alert,
    CircularProgress,
} from '@mui/material';
import {
    ArrowBack,
    Person,
    CalendarToday,
    SwapHoriz,
    CheckCircle,
    Download
} from '@mui/icons-material';
import { booksAPI, lendingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const BookDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [borrowDialogOpen, setBorrowDialogOpen] = useState(false);
    const [borrowDays, setBorrowDays] = useState(14);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const response = await booksAPI.getOne(id);
                setBook(response.data);
            } catch (err) {
                setError('Book not found');
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]);

    const handleBorrow = async () => {
        setActionLoading(true);
        try {
            await lendingAPI.borrow(book._id, borrowDays);
            setBorrowDialogOpen(false);
            // Refresh book data
            const response = await booksAPI.getOne(id);
            setBook(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to borrow book');
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) {
        return <LoadingSpinner fullScreen />;
    }

    if (error || !book) {
        return (
            <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
                <Typography variant="h5" color="error" gutterBottom>
                    {error || 'Book not found'}
                </Typography>
                <Button
                    component={Link}
                    to="/books"
                    startIcon={<ArrowBack />}
                    sx={{ mt: 2 }}
                >
                    Back to Books
                </Button>
            </Container>
        );
    }

    const isOwner = user && book.owner?._id === user._id;
    const isBorrower = user && book.currentBorrower?._id === user._id;
    const canBorrow = isAuthenticated && book.status === 'available' && !isOwner;

    return (
        <Box sx={{ py: 4 }}>
            <Container maxWidth="lg">
                {/* Back button */}
                <Button
                    component={Link}
                    to="/books"
                    startIcon={<ArrowBack />}
                    sx={{ mb: 3 }}
                >
                    Back to Books
                </Button>

                {error && (
                    <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                        {error}
                    </Alert>
                )}

                <Grid container spacing={4}>
                    {/* Book Cover */}
                    <Grid item xs={12} md={4}>
                        <Card sx={{ overflow: 'hidden' }}>
                            <Box
                                component="img"
                                src={book.coverImage || 'https://via.placeholder.com/400x600?text=No+Cover'}
                                alt={book.title}
                                sx={{
                                    width: '100%',
                                    height: 'auto',
                                    aspectRatio: '2/3',
                                    objectFit: 'cover',
                                }}
                            />
                        </Card>
                    </Grid>

                    {/* Book Details */}
                    <Grid item xs={12} md={8}>
                        <Box sx={{ mb: 2 }}>
                            <Chip
                                label={book.status === 'available' ? 'Available' : book.status === 'lent' ? 'Currently Lent' : 'Unavailable'}
                                color={book.status === 'available' ? 'success' : 'warning'}
                                sx={{ mb: 2 }}
                            />
                            <Typography variant="h3" fontWeight={700} sx={{ mb: 1 }}>
                                {book.title}
                            </Typography>
                            <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                                by {book.author}
                            </Typography>
                            <Chip label={book.genre} variant="outlined" sx={{ mr: 1 }} />
                            {book.isbn && (
                                <Chip label={`ISBN: ${book.isbn}`} variant="outlined" size="small" />
                            )}
                        </Box>

                        <Divider sx={{ my: 3 }} />

                        {/* Description */}
                        {book.description && (
                            <Box sx={{ mb: 3 }}>
                                <Typography variant="h6" fontWeight={600} sx={{ mb: 1 }}>
                                    Description
                                </Typography>
                                <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                                    {book.description}
                                </Typography>
                            </Box>
                        )}

                        {/* Owner Info */}
                        <Card sx={{ mb: 3, bgcolor: 'background.default' }}>
                            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Avatar src={book.owner?.avatar}>
                                    {book.owner?.name?.charAt(0)}
                                </Avatar>
                                <Box>
                                    <Typography variant="body2" color="text.secondary">
                                        Owned by
                                    </Typography>
                                    <Typography fontWeight={600}>
                                        {book.owner?.name} {isOwner && '(You)'}
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>

                        {/* Current Borrower (if lent) */}
                        {book.currentBorrower && (
                            <Card sx={{ mb: 3, bgcolor: 'rgba(245, 158, 11, 0.1)' }}>
                                <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <SwapHoriz color="warning" />
                                    <Box>
                                        <Typography variant="body2" color="text.secondary">
                                            Currently borrowed by
                                        </Typography>
                                        <Typography fontWeight={600}>
                                            {book.currentBorrower.name} {isBorrower && '(You)'}
                                        </Typography>
                                    </Box>
                                </CardContent>
                            </Card>
                        )}

                        {/* Actions */}
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                            {canBorrow && (
                                <Button
                                    variant="contained"
                                    size="large"
                                    startIcon={<SwapHoriz />}
                                    onClick={() => setBorrowDialogOpen(true)}
                                >
                                    Borrow This Book
                                </Button>
                            )}
                            {isOwner && (
                                <Button
                                    variant="outlined"
                                    component={Link}
                                    to={`/edit-book/${book._id}`}
                                >
                                    Edit Book
                                </Button>
                            )}
                            {!isAuthenticated && book.status === 'available' && (
                                <Button
                                    variant="contained"
                                    component={Link}
                                    to="/login"
                                    state={{ from: `/books/${book._id}` }}
                                >
                                    Login to Borrow
                                </Button>
                            )}
                        </Box>

                        {/* Meta info */}
                        <Box sx={{ mt: 4, display: 'flex', gap: 3, color: 'text.secondary' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <CalendarToday fontSize="small" />
                                <Typography variant="body2">
                                    Added {new Date(book.createdAt).toLocaleDateString()}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Container>

            {/* Borrow Dialog */}
            <Dialog open={borrowDialogOpen} onClose={() => setBorrowDialogOpen(false)}>
                <DialogTitle>Borrow Book</DialogTitle>
                <DialogContent>
                    <Typography sx={{ mb: 3 }}>
                        How many days would you like to borrow "{book.title}"?
                    </Typography>
                    <TextField
                        type="number"
                        label="Borrowing Period (days)"
                        value={borrowDays}
                        onChange={(e) => setBorrowDays(parseInt(e.target.value) || 14)}
                        inputProps={{ min: 1, max: 30 }}
                        fullWidth
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setBorrowDialogOpen(false)}>Cancel</Button>
                    <Button
                        variant="contained"
                        onClick={handleBorrow}
                        disabled={actionLoading}
                    >
                        {actionLoading ? <CircularProgress size={24} /> : 'Confirm Borrow'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default BookDetail;
