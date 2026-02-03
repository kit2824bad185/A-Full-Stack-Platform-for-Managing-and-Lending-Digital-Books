import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Button,
    Divider,
} from '@mui/material';
import {
    MenuBook,
    SwapHoriz,
    TrendingUp,
    Add,
    ArrowForward,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { booksAPI, lendingAPI, activityAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import BookCard from '../components/BookCard';
import ActivityFeed from '../components/ActivityFeed';

const Dashboard = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalBooks: 0,
        activeBorrowed: 0,
        activeLent: 0,
    });
    const [myBooks, setMyBooks] = useState([]);
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [booksRes, statsRes, activityRes] = await Promise.all([
                    booksAPI.getMyBooks(),
                    lendingAPI.getStats(),
                    activityAPI.getMy({ limit: 5 }),
                ]);

                setMyBooks(booksRes.data.slice(0, 4));
                setStats({
                    totalBooks: booksRes.data.length,
                    activeBorrowed: statsRes.data.activeBorrowed,
                    activeLent: statsRes.data.activeLent,
                });
                setActivities(activityRes.data.activities || []);
            } catch (err) {
                console.error('Failed to fetch dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return <LoadingSpinner fullScreen />;
    }

    const statCards = [
        {
            label: 'My Books',
            value: stats.totalBooks,
            icon: <MenuBook />,
            color: 'primary',
            link: '/my-books',
        },
        {
            label: 'Books Borrowed',
            value: stats.activeBorrowed,
            icon: <SwapHoriz />,
            color: 'warning',
            link: '/my-lending',
        },
        {
            label: 'Books Lent',
            value: stats.activeLent,
            icon: <TrendingUp />,
            color: 'success',
            link: '/my-lending',
        },
    ];

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Welcome Header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h3" fontWeight={700}>
                    Welcome back, {user?.name?.split(' ')[0]}!
                </Typography>
                <Typography color="text.secondary">
                    Here's what's happening with your library today.
                </Typography>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {statCards.map((stat, index) => (
                    <Grid item xs={12} sm={4} key={index}>
                        <Card
                            component={Link}
                            to={stat.link}
                            sx={{
                                textDecoration: 'none',
                                display: 'block',
                            }}
                        >
                            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box
                                    sx={{
                                        width: 56,
                                        height: 56,
                                        borderRadius: 2,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        bgcolor: `${stat.color}.main`,
                                        opacity: 0.9,
                                    }}
                                >
                                    {stat.icon}
                                </Box>
                                <Box>
                                    <Typography variant="h4" fontWeight={700}>
                                        {stat.value}
                                    </Typography>
                                    <Typography color="text.secondary" variant="body2">
                                        {stat.label}
                                    </Typography>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Grid container spacing={4}>
                {/* My Books Section */}
                <Grid item xs={12} md={8}>
                    <Card>
                        <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                                <Typography variant="h5" fontWeight={600}>
                                    My Books
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                    <Button
                                        component={Link}
                                        to="/add-book"
                                        startIcon={<Add />}
                                        variant="contained"
                                        size="small"
                                    >
                                        Add Book
                                    </Button>
                                    <Button
                                        component={Link}
                                        to="/my-books"
                                        endIcon={<ArrowForward />}
                                        size="small"
                                    >
                                        View All
                                    </Button>
                                </Box>
                            </Box>

                            {myBooks.length > 0 ? (
                                <Grid container spacing={2}>
                                    {myBooks.map((book) => (
                                        <Grid item xs={12} sm={6} key={book._id}>
                                            <BookCard book={book} showOwner={false} />
                                        </Grid>
                                    ))}
                                </Grid>
                            ) : (
                                <Box sx={{ textAlign: 'center', py: 6 }}>
                                    <MenuBook sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                                    <Typography color="text.secondary" sx={{ mb: 2 }}>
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
                        </CardContent>
                    </Card>
                </Grid>

                {/* Activity Feed */}
                <Grid item xs={12} md={4}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent>
                            <Typography variant="h5" fontWeight={600} sx={{ mb: 2 }}>
                                Recent Activity
                            </Typography>
                            <Divider sx={{ mb: 2 }} />
                            <ActivityFeed activities={activities} />
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Dashboard;
