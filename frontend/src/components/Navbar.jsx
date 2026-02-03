import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
    AppBar,
    Box,
    Toolbar,
    IconButton,
    Typography,
    Menu,
    MenuItem,
    Container,
    Avatar,
    Button,
    Tooltip,
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    ListItemButton,
    Divider,
} from '@mui/material';
import {
    Menu as MenuIcon,
    Home,
    LibraryBooks,
    Dashboard,
    MenuBook,
    SwapHoriz,
    Person,
    AdminPanelSettings,
    Logout,
    Login as LoginIcon,
    PersonAdd,
    Close,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [anchorElUser, setAnchorElUser] = useState(null);

    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleLogout = () => {
        logout();
        handleCloseUserMenu();
        navigate('/');
    };

    const navItems = [
        { label: 'Home', path: '/', icon: <Home /> },
        { label: 'Browse Books', path: '/books', icon: <LibraryBooks /> },
    ];

    const authNavItems = [
        { label: 'Dashboard', path: '/dashboard', icon: <Dashboard /> },
        { label: 'My Books', path: '/my-books', icon: <MenuBook /> },
        { label: 'Lending', path: '/my-lending', icon: <SwapHoriz /> },
    ];

    const isActive = (path) => location.pathname === path;

    const drawer = (
        <Box sx={{ width: 280, pt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 2, mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }} className="gradient-text">
                    Digital Library
                </Typography>
                <IconButton onClick={handleDrawerToggle}>
                    <Close />
                </IconButton>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <List>
                {navItems.map((item) => (
                    <ListItem key={item.path} disablePadding>
                        <ListItemButton
                            component={Link}
                            to={item.path}
                            selected={isActive(item.path)}
                            onClick={handleDrawerToggle}
                            sx={{
                                mx: 1,
                                borderRadius: 2,
                                '&.Mui-selected': {
                                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: isActive(item.path) ? 'primary.main' : 'text.secondary' }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    </ListItem>
                ))}
                {isAuthenticated && authNavItems.map((item) => (
                    <ListItem key={item.path} disablePadding>
                        <ListItemButton
                            component={Link}
                            to={item.path}
                            selected={isActive(item.path)}
                            onClick={handleDrawerToggle}
                            sx={{
                                mx: 1,
                                borderRadius: 2,
                                '&.Mui-selected': {
                                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: isActive(item.path) ? 'primary.main' : 'text.secondary' }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.label} />
                        </ListItemButton>
                    </ListItem>
                ))}
                {isAdmin && (
                    <ListItem disablePadding>
                        <ListItemButton
                            component={Link}
                            to="/admin"
                            selected={isActive('/admin')}
                            onClick={handleDrawerToggle}
                            sx={{
                                mx: 1,
                                borderRadius: 2,
                                '&.Mui-selected': {
                                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: isActive('/admin') ? 'primary.main' : 'text.secondary' }}>
                                <AdminPanelSettings />
                            </ListItemIcon>
                            <ListItemText primary="Admin Panel" />
                        </ListItemButton>
                    </ListItem>
                )}
            </List>
            {!isAuthenticated && (
                <>
                    <Divider sx={{ my: 2 }} />
                    <Box sx={{ px: 2 }}>
                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<LoginIcon />}
                            component={Link}
                            to="/login"
                            onClick={handleDrawerToggle}
                            sx={{ mb: 1 }}
                        >
                            Login
                        </Button>
                        <Button
                            fullWidth
                            variant="contained"
                            startIcon={<PersonAdd />}
                            component={Link}
                            to="/register"
                            onClick={handleDrawerToggle}
                        >
                            Register
                        </Button>
                    </Box>
                </>
            )}
        </Box>
    );

    return (
        <AppBar position="sticky">
            <Container maxWidth="xl">
                <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 70 } }}>
                    {/* Mobile menu button */}
                    <IconButton
                        color="inherit"
                        onClick={handleDrawerToggle}
                        sx={{ display: { md: 'none' }, mr: 1 }}
                    >
                        <MenuIcon />
                    </IconButton>

                    {/* Logo */}
                    <Typography
                        variant="h5"
                        noWrap
                        component={Link}
                        to="/"
                        sx={{
                            mr: 4,
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            textDecoration: 'none',
                            color: 'inherit',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                        }}
                    >
                        <LibraryBooks sx={{ fontSize: 28 }} />
                        <Box component="span" className="gradient-text" sx={{ display: { xs: 'none', sm: 'block' } }}>
                            Digital Library
                        </Box>
                    </Typography>

                    {/* Desktop nav */}
                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 1 }}>
                        {navItems.map((item) => (
                            <Button
                                key={item.path}
                                component={Link}
                                to={item.path}
                                sx={{
                                    color: isActive(item.path) ? 'primary.main' : 'text.secondary',
                                    fontWeight: isActive(item.path) ? 600 : 400,
                                    '&:hover': { color: 'primary.light' },
                                }}
                            >
                                {item.label}
                            </Button>
                        ))}
                        {isAuthenticated && authNavItems.map((item) => (
                            <Button
                                key={item.path}
                                component={Link}
                                to={item.path}
                                sx={{
                                    color: isActive(item.path) ? 'primary.main' : 'text.secondary',
                                    fontWeight: isActive(item.path) ? 600 : 400,
                                    '&:hover': { color: 'primary.light' },
                                }}
                            >
                                {item.label}
                            </Button>
                        ))}
                        {isAdmin && (
                            <Button
                                component={Link}
                                to="/admin"
                                startIcon={<AdminPanelSettings />}
                                sx={{
                                    color: isActive('/admin') ? 'primary.main' : 'text.secondary',
                                    fontWeight: isActive('/admin') ? 600 : 400,
                                    '&:hover': { color: 'primary.light' },
                                }}
                            >
                                Admin
                            </Button>
                        )}
                    </Box>

                    {/* Auth buttons / User menu */}
                    <Box sx={{ flexGrow: 0 }}>
                        {isAuthenticated ? (
                            <>
                                <Tooltip title="Account">
                                    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                        <Avatar
                                            alt={user?.name}
                                            src={user?.avatar}
                                            sx={{ width: 40, height: 40 }}
                                        >
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </Avatar>
                                    </IconButton>
                                </Tooltip>
                                <Menu
                                    sx={{ mt: '45px' }}
                                    anchorEl={anchorElUser}
                                    anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                                    keepMounted
                                    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                                    open={Boolean(anchorElUser)}
                                    onClose={handleCloseUserMenu}
                                >
                                    <Box sx={{ px: 2, py: 1 }}>
                                        <Typography variant="subtitle1" fontWeight={600}>
                                            {user?.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {user?.email}
                                        </Typography>
                                    </Box>
                                    <Divider />
                                    <MenuItem component={Link} to="/profile" onClick={handleCloseUserMenu}>
                                        <ListItemIcon><Person fontSize="small" /></ListItemIcon>
                                        Profile
                                    </MenuItem>
                                    <MenuItem onClick={handleLogout}>
                                        <ListItemIcon><Logout fontSize="small" /></ListItemIcon>
                                        Logout
                                    </MenuItem>
                                </Menu>
                            </>
                        ) : (
                            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
                                <Button component={Link} to="/login" variant="text">
                                    Login
                                </Button>
                                <Button component={Link} to="/register" variant="contained">
                                    Get Started
                                </Button>
                            </Box>
                        )}
                    </Box>
                </Toolbar>
            </Container>

            {/* Mobile drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', md: 'none' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
                }}
            >
                {drawer}
            </Drawer>
        </AppBar>
    );
};

export default Navbar;
