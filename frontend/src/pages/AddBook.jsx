import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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

const AddBook = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (formData) => {
        setLoading(true);
        setError('');
        try {
            await booksAPI.create(formData);
            navigate('/my-books');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add book');
        } finally {
            setLoading(false);
        }
    };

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
                Add New Book
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
                Share a book from your collection with the community
            </Typography>

            <Card>
                <CardContent sx={{ p: 4 }}>
                    <BookForm
                        onSubmit={handleSubmit}
                        loading={loading}
                        error={error}
                        submitLabel="Add Book"
                    />
                </CardContent>
            </Card>
        </Container>
    );
};

export default AddBook;
