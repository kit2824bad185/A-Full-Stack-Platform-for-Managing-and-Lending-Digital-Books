import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Button,
    Card,
    CardContent,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { booksAPI } from '../services/api';
import BookForm from '../components/BookForm';
import LoadingSpinner from '../components/LoadingSpinner';

const EditBook = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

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

    const handleSubmit = async (formData) => {
        setSaving(true);
        setError('');
        try {
            await booksAPI.update(id, formData);
            navigate('/my-books');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update book');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <LoadingSpinner fullScreen />;
    }

    if (!book) {
        return (
            <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
                <Typography variant="h5" color="error">
                    {error || 'Book not found'}
                </Typography>
                <Button
                    component={Link}
                    to="/my-books"
                    startIcon={<ArrowBack />}
                    sx={{ mt: 2 }}
                >
                    Back to My Books
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Button
                component={Link}
                to="/my-books"
                startIcon={<ArrowBack />}
                sx={{ mb: 3 }}
            >
                Back to My Books
            </Button>

            <Typography variant="h3" fontWeight={700} sx={{ mb: 1 }}>
                Edit Book
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
                Update the details of your book
            </Typography>

            <Card>
                <CardContent sx={{ p: 4 }}>
                    <BookForm
                        initialData={book}
                        onSubmit={handleSubmit}
                        loading={saving}
                        error={error}
                        submitLabel="Save Changes"
                    />
                </CardContent>
            </Card>
        </Container>
    );
};

export default EditBook;
