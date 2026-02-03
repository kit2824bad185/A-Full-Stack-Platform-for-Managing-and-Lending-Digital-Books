import { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Tabs,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Avatar,
    Button,
    Alert,
    CircularProgress,
} from '@mui/material';
import { CheckCircle, SwapHoriz } from '@mui/icons-material';
import { lendingAPI } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const MyLending = () => {
    const [tab, setTab] = useState(0);
    const [borrowed, setBorrowed] = useState([]);
    const [lent, setLent] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [error, setError] = useState('');

    const fetchData = async () => {
        try {
            const [borrowedRes, lentRes] = await Promise.all([
                lendingAPI.getMyBorrowed(),
                lendingAPI.getMyLent(),
            ]);
            setBorrowed(borrowedRes.data);
            setLent(lentRes.data);
        } catch (err) {
            setError('Failed to load lending data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleReturn = async (transactionId) => {
        setActionLoading(transactionId);
        try {
            await lendingAPI.return(transactionId);
            await fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to return book');
        } finally {
            setActionLoading(null);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const getStatusChip = (status, dueDate) => {
        const isOverdue = status === 'active' && new Date(dueDate) < new Date();
        if (isOverdue) {
            return <Chip label="Overdue" color="error" size="small" />;
        }
        switch (status) {
            case 'active':
                return <Chip label="Active" color="warning" size="small" />;
            case 'returned':
                return <Chip label="Returned" color="success" size="small" />;
            default:
                return <Chip label={status} size="small" />;
        }
    };

    if (loading) {
        return <LoadingSpinner fullScreen />;
    }

    const renderTable = (transactions, isBorrowed) => (
        <TableContainer>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Book</TableCell>
                        <TableCell>{isBorrowed ? 'Lender' : 'Borrower'}</TableCell>
                        <TableCell>Borrow Date</TableCell>
                        <TableCell>Due Date</TableCell>
                        <TableCell>Status</TableCell>
                        {isBorrowed && <TableCell>Action</TableCell>}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {transactions.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={isBorrowed ? 6 : 5} sx={{ textAlign: 'center', py: 4 }}>
                                <Typography color="text.secondary">
                                    No {isBorrowed ? 'borrowed' : 'lent'} books
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ) : (
                        transactions.map((transaction) => (
                            <TableRow key={transaction._id}>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Box
                                            component="img"
                                            src={transaction.book?.coverImage || 'https://via.placeholder.com/50x75?text=No+Cover'}
                                            alt={transaction.book?.title}
                                            sx={{ width: 40, height: 60, objectFit: 'cover', borderRadius: 1 }}
                                        />
                                        <Box>
                                            <Typography fontWeight={500}>{transaction.book?.title}</Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {transaction.book?.author}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Avatar sx={{ width: 32, height: 32 }}>
                                            {(isBorrowed ? transaction.lender?.name : transaction.borrower?.name)?.charAt(0)}
                                        </Avatar>
                                        <Typography variant="body2">
                                            {isBorrowed ? transaction.lender?.name : transaction.borrower?.name}
                                        </Typography>
                                    </Box>
                                </TableCell>
                                <TableCell>{formatDate(transaction.borrowDate)}</TableCell>
                                <TableCell>{formatDate(transaction.dueDate)}</TableCell>
                                <TableCell>{getStatusChip(transaction.status, transaction.dueDate)}</TableCell>
                                {isBorrowed && (
                                    <TableCell>
                                        {transaction.status === 'active' && (
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                startIcon={
                                                    actionLoading === transaction._id ? (
                                                        <CircularProgress size={16} />
                                                    ) : (
                                                        <CheckCircle />
                                                    )
                                                }
                                                onClick={() => handleReturn(transaction._id)}
                                                disabled={actionLoading === transaction._id}
                                            >
                                                Return
                                            </Button>
                                        )}
                                    </TableCell>
                                )}
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </TableContainer>
    );

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h3" fontWeight={700} sx={{ mb: 1 }}>
                My Lending Activity
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
                Track your borrowed and lent books
            </Typography>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                    {error}
                </Alert>
            )}

            {/* Stats */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Typography variant="h4" fontWeight={700} color="warning.main">
                                {borrowed.filter((t) => t.status === 'active').length}
                            </Typography>
                            <Typography color="text.secondary">Currently Borrowed</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Typography variant="h4" fontWeight={700} color="success.main">
                                {lent.filter((t) => t.status === 'active').length}
                            </Typography>
                            <Typography color="text.secondary">Currently Lent</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Typography variant="h4" fontWeight={700}>
                                {borrowed.length}
                            </Typography>
                            <Typography color="text.secondary">Total Borrowed</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={6} md={3}>
                    <Card>
                        <CardContent sx={{ textAlign: 'center' }}>
                            <Typography variant="h4" fontWeight={700}>
                                {lent.length}
                            </Typography>
                            <Typography color="text.secondary">Total Lent</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Tabs */}
            <Card>
                <Tabs
                    value={tab}
                    onChange={(e, v) => setTab(v)}
                    sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}
                >
                    <Tab
                        icon={<SwapHoriz />}
                        iconPosition="start"
                        label={`Books I Borrowed (${borrowed.length})`}
                    />
                    <Tab
                        icon={<SwapHoriz />}
                        iconPosition="start"
                        label={`Books I Lent (${lent.length})`}
                    />
                </Tabs>
                <CardContent sx={{ p: 0 }}>
                    {tab === 0 && renderTable(borrowed, true)}
                    {tab === 1 && renderTable(lent, false)}
                </CardContent>
            </Card>
        </Container>
    );
};

export default MyLending;
