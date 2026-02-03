import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Grid,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Alert,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { booksAPI } from '../services/api';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';

const MyBooks = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [deleteDialog, setDeleteDialog] = useState({ open: false, bookId: null });
    const [deleting, setDeleting] = useState(false);

    const fetchBooks = async () => {
        try {
            const response = await booksAPI.getMyBooks();
            setBooks(response.data);
        } catch (err) {
            setError('Failed to load books');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleDeleteClick = (bookId) => {
        setDeleteDialog({ open: true, bookId });
    };

    const handleDeleteConfirm = async () => {
        setDeleting(true);
        try {
            await booksAPI.delete(deleteDialog.bookId);
            setBooks(books.filter((b) => b._id !== deleteDialog.bookId));
            setDeleteDialog({ open: false, bookId: null });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete book');
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return <LoadingSpinner fullScreen />;
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h3" fontWeight={700}>
                        My Books
                    </Typography>
                    <Typography color="text.secondary">
                        Manage your book collection
                    </Typography>
                </Box>
                <Button
                    component={Link}
                    to="/add-book"
                    variant="contained"
                    startIcon={<Add />}
                >
                    Add Book
                </Button>
            </Box>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                    {error}
                </Alert>
            )}

            {books.length > 0 ? (
                <Grid container spacing={3}>
                    {books.map((book) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={book._id}>
                            <BookCard
                                book={book}
                                showActions
                                showOwner={false}
                                onDelete={handleDeleteClick}
                            />
                        </Grid>
                    ))}
                </Grid>
            ) : (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
                        You haven't added any books yet
                    </Typography>
                    <Button
                        component={Link}
                        to="/add-book"
                        variant="contained"
                        startIcon={<Add />}
                    >
                        Add Your First Book
                    </Button>
                </Box>
            )}

            {/* Delete Confirmation Dialog */}
            <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, bookId: null })}>
                <DialogTitle>Delete Book</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this book? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialog({ open: false, bookId: null })}>
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleDeleteConfirm}
                        disabled={deleting}
                    >
                        {deleting ? 'Deleting...' : 'Delete'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default MyBooks;
