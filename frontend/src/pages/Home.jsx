import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    Chip,
} from '@mui/material';
import {
    LibraryBooks,
    SwapHoriz,
    People,
    ArrowForward,
    AutoAwesome,
} from '@mui/icons-material';
import { booksAPI } from '../services/api';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

const features = [
    {
        icon: <LibraryBooks sx={{ fontSize: 40 }} />,
        title: 'Browse Books',
        description: 'Discover thousands of books from our community library.',
    },
    {
        icon: <SwapHoriz sx={{ fontSize: 40 }} />,
        title: 'Borrow & Lend',
        description: 'Share your books with others and borrow what you need.',
    },
    {
        icon: <People sx={{ fontSize: 40 }} />,
        title: 'Community',
        description: 'Join readers worldwide and grow your collection.',
    },
];

const Home = () => {
    const { isAuthenticated } = useAuth();
    const [featuredBooks, setFeaturedBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await booksAPI.getAll({ limit: 4, status: 'available' });
                setFeaturedBooks(response.data.books);
            } catch (err) {
                console.error('Failed to fetch books:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchBooks();
    }, []);

    return (
        <Box>
            {/* Hero Section */}
            <Box
                className="hero-gradient"
                sx={{
                    py: { xs: 8, md: 14 },
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <Container maxWidth="lg">
                    <Grid container spacing={6} alignItems="center">
                        <Grid item xs={12} md={7}>
                            <Box className="fade-in-up">
                                <Chip
                                    icon={<AutoAwesome sx={{ fontSize: 16 }} />}
                                    label="Your Digital Reading Companion"
                                    sx={{
                                        mb: 3,
                                        bgcolor: 'rgba(99, 102, 241, 0.15)',
                                        color: 'primary.light',
                                        fontWeight: 500,
                                    }}
                                />
                                <Typography
                                    variant="h1"
                                    sx={{
                                        fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4rem' },
                                        fontWeight: 800,
                                        lineHeight: 1.1,
                                        mb: 3,
                                    }}
                                >
                                    Discover, Share &{' '}
                                    <Box component="span" className="gradient-text">
                                        Borrow Books
                                    </Box>
                                </Typography>
                                <Typography
                                    variant="h6"
                                    color="text.secondary"
                                    sx={{ mb: 4, fontWeight: 400, maxWidth: 500 }}
                                >
                                    Join our community of book lovers. Share your collection,
                                    discover new reads, and connect with fellow readers worldwide.
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                    {isAuthenticated ? (
                                        <>
                                            <Button
                                                component={Link}
                                                to="/books"
                                                variant="contained"
                                                size="large"
                                                endIcon={<ArrowForward />}
                                            >
                                                Browse Books
                                            </Button>
                                            <Button
                                                component={Link}
                                                to="/add-book"
                                                variant="outlined"
                                                size="large"
                                            >
                                                Add Your Book
                                            </Button>
                                        </>
                                    ) : (
                                        <>
                                            <Button
                                                component={Link}
                                                to="/register"
                                                variant="contained"
                                                size="large"
                                                endIcon={<ArrowForward />}
                                            >
                                                Get Started Free
                                            </Button>
                                            <Button
                                                component={Link}
                                                to="/books"
                                                variant="outlined"
                                                size="large"
                                            >
                                                Explore Library
                                            </Button>
                                        </>
                                    )}
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    height: 400,
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                            >
                                <Box
                                    component="img"
                                    src="/hero-book-1.png"
                                    alt="Digital Library Book"
                                    sx={{
                                        width: 200,
                                        height: 300,
                                        objectFit: 'cover',
                                        borderRadius: 4,
                                        transform: 'rotate(-5deg)',
                                        boxShadow: '0 25px 50px rgba(99, 102, 241, 0.3)',
                                        animation: 'float 3s ease-in-out infinite',
                                        transition: 'transform 0.3s ease',
                                        '&:hover': {
                                            transform: 'rotate(-5deg) scale(1.05)',
                                        },
                                    }}
                                />
                                <Box
                                    component="img"
                                    src="/hero-book-2.png"
                                    alt="Book Stack"
                                    sx={{
                                        width: 200,
                                        height: 300,
                                        objectFit: 'cover',
                                        borderRadius: 4,
                                        transform: 'rotate(5deg) translateX(-60px)',
                                        boxShadow: '0 25px 50px rgba(139, 92, 246, 0.3)',
                                        animation: 'float 3s ease-in-out infinite 0.5s',
                                        transition: 'transform 0.3s ease',
                                        '&:hover': {
                                            transform: 'rotate(5deg) translateX(-60px) scale(1.05)',
                                        },
                                    }}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Features */}
            <Container maxWidth="lg" sx={{ py: 10 }}>
                <Typography
                    variant="h2"
                    textAlign="center"
                    sx={{ mb: 2, fontWeight: 700 }}
                >
                    Why Choose <span className="gradient-text">Digital Library</span>?
                </Typography>
                <Typography
                    variant="body1"
                    color="text.secondary"
                    textAlign="center"
                    sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}
                >
                    Everything you need to manage your reading journey in one place.
                </Typography>

                <Grid container spacing={4}>
                    {features.map((feature, index) => (
                        <Grid item xs={12} md={4} key={index}>
                            <Card
                                sx={{
                                    height: '100%',
                                    textAlign: 'center',
                                    p: 2,
                                }}
                                className="fade-in"
                            >
                                <CardContent>
                                    <Box
                                        sx={{
                                            width: 80,
                                            height: 80,
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
                                            color: 'primary.main',
                                            mx: 'auto',
                                            mb: 3,
                                        }}
                                    >
                                        {feature.icon}
                                    </Box>
                                    <Typography variant="h5" sx={{ mb: 2, fontWeight: 600 }}>
                                        {feature.title}
                                    </Typography>
                                    <Typography color="text.secondary">
                                        {feature.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* Featured Books */}
            <Box sx={{ bgcolor: 'background.paper', py: 10 }}>
                <Container maxWidth="lg">
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                        <Box>
                            <Typography variant="h3" sx={{ fontWeight: 700 }}>
                                Featured Books
                            </Typography>
                            <Typography color="text.secondary">
                                Available now from our community
                            </Typography>
                        </Box>
                        <Button
                            component={Link}
                            to="/books"
                            endIcon={<ArrowForward />}
                        >
                            View All
                        </Button>
                    </Box>

                    {loading ? (
                        <LoadingSpinner />
                    ) : featuredBooks.length > 0 ? (
                        <Grid container spacing={3}>
                            {featuredBooks.map((book) => (
                                <Grid item xs={12} sm={6} md={3} key={book._id}>
                                    <BookCard book={book} />
                                </Grid>
                            ))}
                        </Grid>
                    ) : (
                        <Box sx={{ textAlign: 'center', py: 6 }}>
                            <Typography color="text.secondary">
                                No books available yet. Be the first to add one!
                            </Typography>
                        </Box>
                    )}
                </Container>
            </Box>

            {/* CTA Section */}
            {!isAuthenticated && (
                <Container maxWidth="md" sx={{ py: 10 }}>
                    <Card
                        sx={{
                            p: { xs: 4, md: 6 },
                            textAlign: 'center',
                            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                            border: '1px solid rgba(99, 102, 241, 0.2)',
                        }}
                    >
                        <Typography variant="h3" sx={{ mb: 2, fontWeight: 700 }}>
                            Ready to Start Reading?
                        </Typography>
                        <Typography color="text.secondary" sx={{ mb: 4, maxWidth: 500, mx: 'auto' }}>
                            Join thousands of readers and start sharing your book collection today.
                        </Typography>
                        <Button
                            component={Link}
                            to="/register"
                            variant="contained"
                            size="large"
                            endIcon={<ArrowForward />}
                        >
                            Create Free Account
                        </Button>
                    </Card>
                </Container>
            )}
        </Box>
    );
};

export default Home;
