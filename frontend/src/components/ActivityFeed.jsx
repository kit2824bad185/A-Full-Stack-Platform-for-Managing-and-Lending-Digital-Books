import {
    Box,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Avatar,
    Typography,
    Chip,
} from '@mui/material';
import {
    Add,
    Edit,
    Delete,
    SwapHoriz,
    CheckCircle,
    Person,
} from '@mui/icons-material';

const getActionIcon = (action) => {
    switch (action) {
        case 'BOOK_ADDED':
            return <Add />;
        case 'BOOK_UPDATED':
            return <Edit />;
        case 'BOOK_DELETED':
            return <Delete />;
        case 'BOOK_BORROWED':
            return <SwapHoriz />;
        case 'BOOK_RETURNED':
            return <CheckCircle />;
        case 'PROFILE_UPDATED':
            return <Person />;
        case 'USER_REGISTERED':
            return <Person />;
        default:
            return <SwapHoriz />;
    }
};

const getActionColor = (action) => {
    switch (action) {
        case 'BOOK_ADDED':
            return 'success';
        case 'BOOK_UPDATED':
            return 'info';
        case 'BOOK_DELETED':
            return 'error';
        case 'BOOK_BORROWED':
            return 'warning';
        case 'BOOK_RETURNED':
            return 'success';
        default:
            return 'primary';
    }
};

const getActionLabel = (action) => {
    return action.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
};

const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
};

const ActivityFeed = ({ activities = [], showUser = false }) => {
    if (activities.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography color="text.secondary">
                    No activity yet
                </Typography>
            </Box>
        );
    }

    return (
        <List sx={{ py: 0 }}>
            {activities.map((activity, index) => (
                <ListItem
                    key={activity._id || index}
                    sx={{
                        px: 0,
                        py: 1.5,
                        borderBottom: index < activities.length - 1 ? '1px solid' : 'none',
                        borderColor: 'divider',
                    }}
                >
                    <ListItemAvatar>
                        <Avatar
                            sx={{
                                width: 40,
                                height: 40,
                                bgcolor: `${getActionColor(activity.action)}.main`,
                                opacity: 0.9,
                            }}
                        >
                            {getActionIcon(activity.action)}
                        </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                        primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                {showUser && activity.user && (
                                    <Typography variant="body2" fontWeight={600}>
                                        {activity.user.name}
                                    </Typography>
                                )}
                                <Chip
                                    size="small"
                                    label={getActionLabel(activity.action)}
                                    color={getActionColor(activity.action)}
                                    sx={{ height: 24, fontSize: '0.75rem' }}
                                />
                            </Box>
                        }
                        secondary={
                            <Box sx={{ mt: 0.5 }}>
                                <Typography variant="body2" color="text.secondary">
                                    {activity.details}
                                </Typography>
                                <Typography variant="caption" color="text.disabled">
                                    {formatDate(activity.createdAt)}
                                </Typography>
                            </Box>
                        }
                    />
                    {activity.relatedBook?.coverImage && (
                        <Box
                            component="img"
                            src={activity.relatedBook.coverImage}
                            alt=""
                            sx={{
                                width: 40,
                                height: 60,
                                objectFit: 'cover',
                                borderRadius: 1,
                                ml: 2,
                            }}
                        />
                    )}
                </ListItem>
            ))}
        </List>
    );
};

export default ActivityFeed;
