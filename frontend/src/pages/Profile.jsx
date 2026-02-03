import { useState } from 'react';
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    TextField,
    Button,
    Avatar,
    Divider,
    Alert,
    CircularProgress,
} from '@mui/material';
import { Person, Email, Save } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const Profile = () => {
    const { user, updateUser } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [loading, setLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleProfileChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await authAPI.updateProfile(formData);
            updateUser(response.data);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.message || 'Failed to update profile',
            });
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setMessage({ type: 'error', text: 'New passwords do not match' });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setMessage({ type: 'error', text: 'Password must be at least 6 characters' });
            return;
        }

        setPasswordLoading(true);

        try {
            await authAPI.changePassword({
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword,
            });
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setMessage({ type: 'success', text: 'Password changed successfully!' });
        } catch (err) {
            setMessage({
                type: 'error',
                text: err.response?.data?.message || 'Failed to change password',
            });
        } finally {
            setPasswordLoading(false);
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Typography variant="h3" fontWeight={700} sx={{ mb: 1 }}>
                Profile Settings
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
                Manage your account information
            </Typography>

            {message.text && (
                <Alert severity={message.type} sx={{ mb: 3 }} onClose={() => setMessage({ type: '', text: '' })}>
                    {message.text}
                </Alert>
            )}

            <Grid container spacing={4}>
                {/* Profile Info */}
                <Grid item xs={12} md={4}>
                    <Card sx={{ textAlign: 'center', p: 3 }}>
                        <Avatar
                            src={user?.avatar}
                            sx={{
                                width: 120,
                                height: 120,
                                mx: 'auto',
                                mb: 2,
                                fontSize: 48,
                            }}
                        >
                            {user?.name?.charAt(0)}
                        </Avatar>
                        <Typography variant="h5" fontWeight={600}>
                            {user?.name}
                        </Typography>
                        <Typography color="text.secondary" sx={{ mb: 1 }}>
                            {user?.email}
                        </Typography>
                        <Typography
                            variant="caption"
                            sx={{
                                px: 2,
                                py: 0.5,
                                borderRadius: 1,
                                bgcolor: user?.role === 'admin' ? 'primary.main' : 'grey.700',
                                color: 'white',
                            }}
                        >
                            {user?.role?.toUpperCase()}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                            Member since {new Date(user?.createdAt).toLocaleDateString()}
                        </Typography>
                    </Card>
                </Grid>

                {/* Edit Forms */}
                <Grid item xs={12} md={8}>
                    {/* Edit Profile */}
                    <Card sx={{ mb: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                            <Typography variant="h6" fontWeight={600} sx={{ mb: 3 }}>
                                Edit Profile
                            </Typography>
                            <Box component="form" onSubmit={handleProfileSubmit}>
                                <TextField
                                    fullWidth
                                    label="Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleProfileChange}
                                    sx={{ mb: 3 }}
                                    InputProps={{
                                        startAdornment: <Person sx={{ mr: 1, color: 'text.secondary' }} />,
                                    }}
                                />
                                <TextField
                                    fullWidth
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleProfileChange}
                                    sx={{ mb: 3 }}
                                    InputProps={{
                                        startAdornment: <Email sx={{ mr: 1, color: 'text.secondary' }} />,
                                    }}
                                />
                                <Button
                                    type="submit"
                                    variant="contained"
                                    startIcon={loading ? <CircularProgress size={20} /> : <Save />}
                                    disabled={loading}
                                >
                                    Save Changes
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>

                    {/* Change Password */}
                    <Card>
                        <CardContent sx={{ p: 3 }}>
                            <Typography variant="h6" fontWeight={600} sx={{ mb: 3 }}>
                                Change Password
                            </Typography>
                            <Box component="form" onSubmit={handlePasswordSubmit}>
                                <TextField
                                    fullWidth
                                    label="Current Password"
                                    name="currentPassword"
                                    type="password"
                                    value={passwordData.currentPassword}
                                    onChange={handlePasswordChange}
                                    sx={{ mb: 3 }}
                                />
                                <TextField
                                    fullWidth
                                    label="New Password"
                                    name="newPassword"
                                    type="password"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    sx={{ mb: 3 }}
                                />
                                <TextField
                                    fullWidth
                                    label="Confirm New Password"
                                    name="confirmPassword"
                                    type="password"
                                    value={passwordData.confirmPassword}
                                    onChange={handlePasswordChange}
                                    sx={{ mb: 3 }}
                                />
                                <Button
                                    type="submit"
                                    variant="outlined"
                                    disabled={passwordLoading}
                                >
                                    {passwordLoading ? <CircularProgress size={20} /> : 'Change Password'}
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Profile;
