const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

// Models
const User = require('./models/User');
const Book = require('./models/Book');
const Transaction = require('./models/Transaction');
const ActivityLog = require('./models/ActivityLog');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/digital-library');
        console.log('MongoDB Connected for seeding...');
    } catch (error) {
        console.error('Connection error:', error);
        process.exit(1);
    }
};

const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany();
        await Book.deleteMany();
        await Transaction.deleteMany();
        await ActivityLog.deleteMany();

        console.log('Cleared existing data');

        // Create users
        const users = await User.create([
            {
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123',
                role: 'admin'
            },
            {
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
                role: 'user'
            },
            {
                name: 'Jane Smith',
                email: 'jane@example.com',
                password: 'password123',
                role: 'user'
            },
            {
                name: 'Bob Wilson',
                email: 'bob@example.com',
                password: 'password123',
                role: 'user'
            }
        ]);

        console.log('Created users');

        // Create books
        const books = await Book.create([
            {
                title: 'The Great Gatsby',
                author: 'F. Scott Fitzgerald',
                genre: 'Fiction',
                description: 'A story of decadence and excess, Gatsby explores the American Dream in the Jazz Age.',
                isbn: '978-0743273565',
                status: 'available',
                owner: users[1]._id
            },
            {
                title: '1984',
                author: 'George Orwell',
                genre: 'Science Fiction',
                description: 'A dystopian novel set in a totalitarian society ruled by Big Brother.',
                isbn: '978-0451524935',
                status: 'available',
                owner: users[1]._id
            },
            {
                title: 'To Kill a Mockingbird',
                author: 'Harper Lee',
                genre: 'Fiction',
                description: 'The story of racial injustice and the loss of innocence in the American South.',
                isbn: '978-0446310789',
                status: 'available',
                owner: users[2]._id
            },
            {
                title: 'Pride and Prejudice',
                author: 'Jane Austen',
                genre: 'Romance',
                description: 'A romantic novel following Elizabeth Bennet as she navigates British society.',
                isbn: '978-0141439518',
                status: 'available',
                owner: users[2]._id
            },
            {
                title: 'The Hobbit',
                author: 'J.R.R. Tolkien',
                genre: 'Fantasy',
                description: 'Bilbo Baggins embarks on an unexpected journey with a company of dwarves.',
                isbn: '978-0547928227',
                status: 'available',
                owner: users[3]._id
            },
            {
                title: 'Dune',
                author: 'Frank Herbert',
                genre: 'Science Fiction',
                description: 'An epic science fiction novel set on the desert planet Arrakis.',
                isbn: '978-0441172719',
                status: 'available',
                owner: users[3]._id
            },
            {
                title: 'The Da Vinci Code',
                author: 'Dan Brown',
                genre: 'Thriller',
                description: 'A symbologist uncovers secrets hidden in Leonardo da Vinci\'s artwork.',
                isbn: '978-0307474278',
                status: 'available',
                owner: users[1]._id
            },
            {
                title: 'Steve Jobs',
                author: 'Walter Isaacson',
                genre: 'Biography',
                description: 'The biography of Apple co-founder Steve Jobs.',
                isbn: '978-1451648539',
                status: 'available',
                owner: users[2]._id
            }
        ]);

        console.log('Created books');

        // Create some transactions
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 14);

        await Transaction.create([
            {
                book: books[0]._id,
                lender: users[1]._id,
                borrower: users[2]._id,
                status: 'returned',
                borrowDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
                dueDate: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000),
                returnDate: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000)
            }
        ]);

        console.log('Created transactions');

        // Create activity logs
        await ActivityLog.create([
            {
                user: users[1]._id,
                action: 'BOOK_ADDED',
                details: 'Added: The Great Gatsby',
                relatedBook: books[0]._id
            },
            {
                user: users[2]._id,
                action: 'BOOK_BORROWED',
                details: 'Borrowed: The Great Gatsby',
                relatedBook: books[0]._id
            },
            {
                user: users[2]._id,
                action: 'BOOK_RETURNED',
                details: 'Returned: The Great Gatsby',
                relatedBook: books[0]._id
            }
        ]);

        console.log('Created activity logs');
        console.log('\n--- Seed Complete ---');
        console.log('Users created:');
        console.log('  Admin: admin@example.com / password123');
        console.log('  User: john@example.com / password123');
        console.log('  User: jane@example.com / password123');
        console.log('  User: bob@example.com / password123');

    } catch (error) {
        console.error('Seeding error:', error);
    }
};

const runSeed = async () => {
    await connectDB();
    await seedData();
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
};

runSeed();
