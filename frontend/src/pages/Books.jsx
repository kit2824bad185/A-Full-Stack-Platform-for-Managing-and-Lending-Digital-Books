import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Grid,
    TextField,
    InputAdornment,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Pagination,
    Chip,
} from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import { booksAPI } from '../services/api';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';

const genres = [
    'All',
    'Fiction',
    'Non-Fiction',
    'Science Fiction',
    'Fantasy',
    'Mystery',
    'Thriller',
    'Romance',
    'Horror',
    'Biography',
    'History',
    'Science',
    'Technology',
    'Self-Help',
    'Children',
    'Other',
];

const Books = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [total, setTotal] = useState(0);
    const [pages, setPages] = useState(1);

    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        genre: searchParams.get('genre') || 'All',
        status: searchParams.get('status') || 'all',
        page: parseInt(searchParams.get('page')) || 1,
    });

    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true);
            try {
                const params = {
                    page: filters.page,
                    limit: 12,
                };
                if (filters.search) params.search = filters.search;
                if (filters.genre !== 'All') params.genre = filters.genre;
                if (filters.status !== 'all') params.status = filters.status;

                const response = await booksAPI.getAll(params);
                setBooks(response.data.books);
                setTotal(response.data.total);
                setPages(response.data.pages);
            } catch (err) {
                console.error('Failed to fetch books:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, [filters]);

    const handleFilterChange = (key, value) => {
        const newFilters = { ...filters, [key]: value, page: 1 };
        setFilters(newFilters);

        const params = new URLSearchParams();
        if (newFilters.search) params.set('search', newFilters.search);
        if (newFilters.genre !== 'All') params.set('genre', newFilters.genre);
        if (newFilters.status !== 'all') params.set('status', newFilters.status);
        if (newFilters.page > 1) params.set('page', newFilters.page);
        setSearchParams(params);
    };

    const handlePageChange = (event, value) => {
        const newFilters = { ...filters, page: value };
        setFilters(newFilters);

        const params = new URLSearchParams(searchParams);
        params.set('page', value);
        setSearchParams(params);
    };

    return (
        <Box sx={{ py: 4 }}>
            <Container maxWidth="lg">
                {/* Header */}
                <Box sx={{ mb: 4 }}>
                    <Typography variant="h3" fontWeight={700} sx={{ mb: 1 }}>
                        Browse Books
                    </Typography>
                    <Typography color="text.secondary">
                        Discover books from our community library
                    </Typography>
                </Box>

                {/* Filters */}
                <Box
                    sx={{
                        display: 'flex',
                        gap: 2,
                        mb: 4,
                        flexWrap: 'wrap',
                        alignItems: 'center',
                    }}
                >
                    <TextField
                        placeholder="Search by title, author..."
                        value={filters.search}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        sx={{ flexGrow: 1, minWidth: 200 }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                        }}
                    />

                    <FormControl sx={{ minWidth: 150 }}>
                        <InputLabel>Genre</InputLabel>
                        <Select
                            value={filters.genre}
                            onChange={(e) => handleFilterChange('genre', e.target.value)}
                            label="Genre"
                            startAdornment={
                                <InputAdornment position="start">
                                    <FilterList />
                                </InputAdornment>
                            }
                        >
                            {genres.map((genre) => (
                                <MenuItem key={genre} value={genre}>
                                    {genre}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <FormControl sx={{ minWidth: 140 }}>
                        <InputLabel>Status</InputLabel>
                        <Select
                            value={filters.status}
                            onChange={(e) => handleFilterChange('status', e.target.value)}
                            label="Status"
                        >
                            <MenuItem value="all">All</MenuItem>
                            <MenuItem value="available">Available</MenuItem>
                            <MenuItem value="lent">Lent Out</MenuItem>
                        </Select>
                    </FormControl>
                </Box>

                {/* Results count */}
                <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Chip
                        label={`${total} book${total !== 1 ? 's' : ''} found`}
                        variant="outlined"
                    />
                    {filters.genre !== 'All' && (
                        <Chip
                            label={filters.genre}
                            onDelete={() => handleFilterChange('genre', 'All')}
                            color="primary"
                        />
                    )}
                    {filters.status !== 'all' && (
                        <Chip
                            label={filters.status === 'available' ? 'Available' : 'Lent Out'}
                            onDelete={() => handleFilterChange('status', 'all')}
                            color="primary"
                        />
                    )}
                </Box>

                {/* Books Grid */}
                {loading ? (
                    <LoadingSpinner />
                ) : books.length > 0 ? (
                    <>
                        <Grid container spacing={3}>
                            {books.map((book) => (
                                <Grid item xs={12} sm={6} md={4} lg={3} key={book._id}>
                                    <BookCard book={book} />
                                </Grid>
                            ))}
                        </Grid>

                        {/* Pagination */}
                        {pages > 1 && (
                            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                                <Pagination
                                    count={pages}
                                    page={filters.page}
                                    onChange={handlePageChange}
                                    color="primary"
                                    size="large"
                                />
                            </Box>
                        )}
                    </>
                ) : (
                    <Box sx={{ textAlign: 'center', py: 8 }}>
                        <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                            No books found
                        </Typography>
                        <Typography color="text.disabled">
                            Try adjusting your search or filters
                        </Typography>
                    </Box>
                )}
            </Container>
        </Box>
    );
};

export default Books;
