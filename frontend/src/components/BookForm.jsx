import { useState } from 'react';
import {
    Box,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Typography,
    CircularProgress,
    Alert,
} from '@mui/material';
import { CloudUpload, Image, PictureAsPdf } from '@mui/icons-material';

const genres = [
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

const BookForm = ({
    initialData = {},
    onSubmit,
    loading = false,
    error = null,
    submitLabel = 'Save Book',
}) => {
    const [formData, setFormData] = useState({
        title: initialData.title || '',
        author: initialData.author || '',
        genre: initialData.genre || '',
        description: initialData.description || '',
        isbn: initialData.isbn || '',
    });
    const [coverImage, setCoverImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(initialData.coverImage || '');
    const [bookFile, setBookFile] = useState(null);
    const [bookFileUrl, setBookFileUrl] = useState(initialData.fileUrl || '');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCoverImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setBookFile(file);
            setBookFileUrl(file.name);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach((key) => {
            if (formData[key]) {
                data.append(key, formData[key]);
            }
        });
        if (coverImage) {
            data.append('coverImage', coverImage);
        }
        if (bookFile) {
            data.append('bookFile', bookFile);
        }
        onSubmit(data);
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600 }}>
            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            <TextField
                fullWidth
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                sx={{ mb: 3 }}
            />

            <TextField
                fullWidth
                label="Author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                sx={{ mb: 3 }}
            />

            <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Genre</InputLabel>
                <Select
                    name="genre"
                    value={formData.genre}
                    onChange={handleChange}
                    label="Genre"
                    required
                >
                    {genres.map((genre) => (
                        <MenuItem key={genre} value={genre}>
                            {genre}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>

            <TextField
                fullWidth
                label="ISBN (optional)"
                name="isbn"
                value={formData.isbn}
                onChange={handleChange}
                sx={{ mb: 3 }}
            />

            <TextField
                fullWidth
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={4}
                sx={{ mb: 3 }}
            />

            {/* Image Upload */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Cover Image
                </Typography>
                <Box
                    sx={{
                        display: 'flex',
                        gap: 3,
                        alignItems: 'flex-start',
                    }}
                >
                    {previewUrl ? (
                        <Box
                            component="img"
                            src={previewUrl}
                            alt="Cover preview"
                            sx={{
                                width: 120,
                                height: 180,
                                objectFit: 'cover',
                                borderRadius: 2,
                                border: '1px solid',
                                borderColor: 'divider',
                            }}
                        />
                    ) : (
                        <Box
                            sx={{
                                width: 120,
                                height: 180,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: 2,
                                border: '2px dashed',
                                borderColor: 'divider',
                                bgcolor: 'background.paper',
                            }}
                        >
                            <Image sx={{ fontSize: 48, color: 'text.disabled' }} />
                        </Box>
                    )}
                    <Box>
                        <Button
                            variant="outlined"
                            component="label"
                            startIcon={<CloudUpload />}
                        >
                            Upload Image
                            <input
                                type="file"
                                hidden
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </Button>
                        <Typography variant="caption" display="block" sx={{ mt: 1, color: 'text.secondary' }}>
                            Recommended: 300x400px, max 5MB
                        </Typography>
                    </Box>
                </Box>
            </Box>

            {/* Book File Upload */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Book File (PDF or ePub)
                </Typography>
                <Box
                    sx={{
                        display: 'flex',
                        gap: 3,
                        alignItems: 'center',
                        p: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 1,
                        bgcolor: 'background.default'
                    }}
                >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1 }}>
                        <PictureAsPdf color={bookFile ? "primary" : "disabled"} />
                        <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                {bookFile ? bookFile.name : (bookFileUrl ? 'Current file available' : 'No file selected')}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {bookFile ? `${(bookFile.size / 1024 / 1024).toFixed(2)} MB` : 'Upload a PDF or ePub file'}
                            </Typography>
                        </Box>
                    </Box>
                    <Button
                        variant="outlined"
                        component="label"
                        startIcon={<CloudUpload />}
                    >
                        Select File
                        <input
                            type="file"
                            hidden
                            accept=".pdf,.epub,application/pdf,application/epub+zip"
                            onChange={handleFileChange}
                        />
                    </Button>
                </Box>
            </Box>

            <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                sx={{ minWidth: 150 }}
            >
                {loading ? <CircularProgress size={24} /> : submitLabel}
            </Button>
        </Box>
    );
};

export default BookForm;
