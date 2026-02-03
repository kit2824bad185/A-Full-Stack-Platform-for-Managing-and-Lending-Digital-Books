import { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Avatar,
    Chip,
    Divider,
} from '@mui/material';
import {
    People,
    MenuBook,
    SwapHoriz,
    TrendingUp,
} from '@mui/icons-material';
import { usersAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ActivityFeed from '../components/ActivityFeed';
import { activityAPI } from '../services/api';

const AdminDashboard = () => {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, usersRes, activityRes] = await Promise.all([
                    usersAPI.getDashboardStats(),
                    usersAPI.getAll({ limit: 10 }),
                    activityAPI.getAll({ limit: 10 }),
                ]);
                setStats(statsRes.data.stats);
                setUsers(usersRes.data.users);
                setActivities(activityRes.data.activities || []);
            } catch (err) {
                console.error('Failed to fetch admin data:', err);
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
            label: 'Total Users',
            value: stats?.totalUsers || 0,
            icon: <People />,
            color: 'primary',
        },
        {
            label: 'Total Books',
            value: stats?.totalBooks || 0,
            icon: <MenuBook />,
            color: 'secondary',
        },
        {
            label: 'Active Loans',
            value: stats?.activeTransactions || 0,
            icon: <SwapHoriz />,
            color: 'warning',
        },
        {
            label: 'Available Books',
            value: stats?.availableBooks || 0,
            icon: <TrendingUp />,
            color: 'success',
        },
    ];

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h3" fontWeight={700} sx={{ mb: 1 }}>
                Admin Dashboard
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
                System overview and management
            </Typography>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {statCards.map((stat, index) => (
                    <Grid item xs={6} md={3} key={index}>
                        <Card>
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
                {/* Users Table */}
                <Grid item xs={12} md={7}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
                                Recent Users
                            </Typography>
                            <TableContainer>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>User</TableCell>
                                            <TableCell>Email</TableCell>
                                            <TableCell>Role</TableCell>
                                            <TableCell>Joined</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {users.map((user) => (
                                            <TableRow key={user._id}>
                                                <TableCell>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        <Avatar sx={{ width: 32, height: 32 }}>
                                                            {user.name?.charAt(0)}
                                                        </Avatar>
                                                        <Typography variant="body2">{user.name}</Typography>
                                                    </Box>
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {user.email}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell>
                                                    <Chip
                                                        label={user.role}
                                                        size="small"
                                                        color={user.role === 'admin' ? 'primary' : 'default'}
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {new Date(user.createdAt).toLocaleDateString()}
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Activity Feed */}
                <Grid item xs={12} md={5}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent>
                            <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
                                System Activity
                            </Typography>
                            <Divider sx={{ mb: 2 }} />
                            <ActivityFeed activities={activities} showUser />
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );
};

export default AdminDashboard;
