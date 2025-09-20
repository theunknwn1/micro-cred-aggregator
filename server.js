const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:3001', 'http://127.0.0.1:5500', 'http://127.0.0.1:3001', 'http://localhost:5173'],
    credentials: true
}));
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Simulate network delay for realistic API behavior
const simulateDelay = (min = 500, max = 1500) => {
    const delay = Math.floor(Math.random() * (max - min + 1)) + min;
    return new Promise(resolve => setTimeout(resolve, delay));
};

// Enhanced certificate formatting with computed fields
const formatCertificate = (cert) => {
    const now = new Date();
    const completionDate = new Date(cert.completionDate);
    const expiryDate = cert.expiryDate ? new Date(cert.expiryDate) : null;

    return {
        ...cert,
        isExpired: expiryDate ? expiryDate < now : false,
        daysUntilExpiry: expiryDate ? 
            Math.ceil((expiryDate - now) / (1000 * 60 * 60 * 24)) : null,
        ageInDays: Math.floor((now - completionDate) / (1000 * 60 * 60 * 24)),
        isRecent: Math.floor((now - completionDate) / (1000 * 60 * 60 * 24)) <= 30,
        completionYear: completionDate.getFullYear(),
        completionMonth: completionDate.getMonth() + 1
    };
};

// Load user data from JSON file with fallback
function loadUserData() {
    try {
        const dataPath = path.join(__dirname, 'data.json');
        const rawData = fs.readFileSync(dataPath, 'utf8');
        const data = JSON.parse(rawData);
        console.log(`✅ Loaded data for ${Object.keys(data).length} users from data.json`);
        return data;
    } catch (error) {
        console.error('❌ Error loading data.json:', error.message);
        console.log('🔄 Using fallback embedded data...');
        return getFallbackData();
    }
}

// Fallback data if data.json is not available
function getFallbackData() {
    return {
        "user1": {
            "id": "user1",
            "name": "Alex Chen",
            "email": "alex.chen@email.com",
            "joinDate": "2023-01-15",
            "totalCertificates": 6,
            "totalHours": 750,
            "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            "bio": "Full-stack developer and data scientist with expertise in machine learning and cloud computing.",
            "location": "San Francisco, CA",
            "linkedin": "https://linkedin.com/in/alexchen",
            "website": "https://alexchen.dev",
            "certificates": [
                {
                    "id": "cert_001",
                    "courseName": "Google Data Analytics Professional Certificate",
                    "platform": "Coursera",
                    "institution": "Google",
                    "completionDate": "2024-08-15",
                    "issueDate": "2024-08-15",
                    "expiryDate": "2027-08-15",
                    "certificateUrl": "https://coursera.org/verify/cert123",
                    "verificationStatus": "Verified",
                    "duration": "6 months",
                    "hours": 180,
                    "grade": "98%",
                    "creditsEarned": 12,
                    "skills": ["Data Analysis", "SQL", "Tableau", "R Programming", "Data Visualization", "Statistical Analysis"],
                    "description": "Professional certificate covering data analysis fundamentals, SQL, and visualization",
                    "category": "Data Science",
                    "thumbnail": "https://via.placeholder.com/350x140/4285f4/white?text=Google+Data"
                },
                {
                    "id": "cert_002",
                    "courseName": "Full Stack Web Development Bootcamp",
                    "platform": "Udemy",
                    "institution": "Udemy",
                    "completionDate": "2024-07-22",
                    "issueDate": "2024-07-22",
                    "expiryDate": null,
                    "certificateUrl": "https://udemy.com/certificate/UC-xyz789",
                    "verificationStatus": "Verified",
                    "duration": "65 hours",
                    "hours": 65,
                    "grade": "100%",
                    "skills": ["HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"],
                    "description": "Complete web development course covering modern technologies",
                    "category": "Web Development",
                    "thumbnail": "https://via.placeholder.com/350x140/a435f0/white?text=Full+Stack"
                },
                {
                    "id": "cert_003",
                    "courseName": "AWS Solutions Architect Associate",
                    "platform": "AWS",
                    "institution": "Amazon Web Services",
                    "completionDate": "2024-06-10",
                    "issueDate": "2024-06-10",
                    "expiryDate": "2027-06-10",
                    "certificateUrl": "https://aws.amazon.com/verification/cert456",
                    "verificationStatus": "Verified",
                    "duration": "3 months prep",
                    "hours": 120,
                    "grade": "Pass",
                    "skills": ["Cloud Architecture", "AWS Services", "Security", "Scalability"],
                    "description": "Industry-recognized certification for AWS cloud architecture",
                    "category": "Cloud Computing",
                    "thumbnail": "https://via.placeholder.com/350x140/ff9900/white?text=AWS+SAA"
                }
            ]
        },
        "user2": {
            "id": "user2",
            "name": "Sarah Johnson",
            "email": "sarah.j@email.com",
            "joinDate": "2022-09-20",
            "totalCertificates": 5,
            "totalHours": 320,
            "profileImage": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
            "bio": "Digital marketing specialist with expertise in design and data-driven campaigns.",
            "location": "New York, NY",
            "certificates": [
                {
                    "id": "cert_004",
                    "courseName": "Digital Marketing Nanodegree",
                    "platform": "Udacity",
                    "institution": "Udacity",
                    "completionDate": "2024-08-30",
                    "issueDate": "2024-08-30",
                    "expiryDate": null,
                    "certificateUrl": "https://udacity.com/verify/nanodegree123",
                    "verificationStatus": "Verified",
                    "duration": "4 months",
                    "hours": 120,
                    "grade": "Excellent",
                    "skills": ["Digital Marketing", "SEO", "Google Analytics", "Social Media Marketing"],
                    "description": "Comprehensive digital marketing program",
                    "category": "Marketing",
                    "thumbnail": "https://via.placeholder.com/350x140/02b3e4/white?text=Digital+Marketing"
                },
                {
                    "id": "cert_005",
                    "courseName": "Adobe Creative Suite Mastery",
                    "platform": "LinkedIn Learning",
                    "institution": "LinkedIn",
                    "completionDate": "2024-07-15",
                    "issueDate": "2024-07-15",
                    "expiryDate": null,
                    "certificateUrl": "https://linkedin.com/learning/cert456",
                    "verificationStatus": "Verified",
                    "duration": "60 hours",
                    "hours": 60,
                    "grade": "Completed",
                    "skills": ["Photoshop", "Illustrator", "InDesign", "Premiere Pro"],
                    "description": "Complete Adobe Creative Suite training",
                    "category": "Design",
                    "thumbnail": "https://via.placeholder.com/350x140/0077b5/white?text=Adobe+Suite"
                }
            ]
        },
        "user3": {
            "id": "user3",
            "name": "Michael Rodriguez",
            "email": "m.rodriguez@email.com",
            "joinDate": "2023-05-12",
            "totalCertificates": 4,
            "totalHours": 380,
            "profileImage": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            "bio": "Cybersecurity professional and certified project manager.",
            "location": "Austin, TX",
            "certificates": [
                {
                    "id": "cert_006",
                    "courseName": "Cybersecurity Fundamentals",
                    "platform": "Coursera",
                    "institution": "IBM",
                    "completionDate": "2024-08-25",
                    "issueDate": "2024-08-25",
                    "expiryDate": "2027-08-25",
                    "certificateUrl": "https://coursera.org/verify/ibm789",
                    "verificationStatus": "Verified",
                    "duration": "3 months",
                    "hours": 90,
                    "grade": "96%",
                    "skills": ["Network Security", "Threat Analysis", "Risk Management"],
                    "description": "Comprehensive cybersecurity training",
                    "category": "Cybersecurity",
                    "thumbnail": "https://via.placeholder.com/350x140/1f70c1/white?text=IBM+Security"
                },
                {
                    "id": "cert_007",
                    "courseName": "Project Management Professional (PMP)",
                    "platform": "PMI",
                    "institution": "Project Management Institute",
                    "completionDate": "2024-06-30",
                    "issueDate": "2024-06-30",
                    "expiryDate": "2027-06-30",
                    "certificateUrl": "https://pmi.org/verify/cert321",
                    "verificationStatus": "Verified",
                    "duration": "6 months prep",
                    "hours": 180,
                    "grade": "Pass",
                    "skills": ["Project Management", "Agile", "Risk Management", "Leadership"],
                    "description": "Global standard for project management",
                    "category": "Project Management",
                    "thumbnail": "https://via.placeholder.com/350x140/0073e6/white?text=PMP+Certified"
                }
            ]
        },
        "user4": {
            "id": "user4",
            "name": "Emily Zhang",
            "email": "emily.zhang@email.com",
            "joinDate": "2023-03-08",
            "totalCertificates": 7,
            "totalHours": 450,
            "profileImage": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
            "bio": "Product manager and business analyst with expertise in agile methodologies.",
            "location": "Seattle, WA",
            "certificates": [
                {
                    "id": "cert_008",
                    "courseName": "Google Project Management Professional Certificate",
                    "platform": "Coursera",
                    "institution": "Google",
                    "completionDate": "2024-09-10",
                    "issueDate": "2024-09-10",
                    "expiryDate": "2027-09-10",
                    "certificateUrl": "https://coursera.org/verify/google-pm123",
                    "verificationStatus": "Verified",
                    "duration": "6 months",
                    "hours": 150,
                    "grade": "97%",
                    "skills": ["Project Management", "Scrum", "Agile", "Risk Management"],
                    "description": "Comprehensive project management training",
                    "category": "Project Management",
                    "thumbnail": "https://via.placeholder.com/350x140/4285f4/white?text=Google+PM"
                },
                {
                    "id": "cert_009",
                    "courseName": "Business Analytics Specialization",
                    "platform": "Coursera",
                    "institution": "University of Pennsylvania",
                    "completionDate": "2024-07-28",
                    "issueDate": "2024-07-28",
                    "expiryDate": "2027-07-28",
                    "certificateUrl": "https://coursera.org/verify/wharton789",
                    "verificationStatus": "Verified",
                    "duration": "5 months",
                    "hours": 100,
                    "grade": "94%",
                    "skills": ["Business Analytics", "Data Analysis", "Excel", "Tableau"],
                    "description": "Advanced business analytics program from Wharton",
                    "category": "Business Analytics",
                    "thumbnail": "https://via.placeholder.com/350x140/990000/white?text=Wharton"
                }
            ]
        }
    };
}

// Load data once on startup
let USER_DATA = loadUserData();

// API Routes

// Health check endpoint
app.get('/api/health', (req, res) => {
    try {
        res.json({
            status: 'healthy',
            timestamp: new Date().toISOString(),
            version: '2.0.0',
            totalUsers: Object.keys(USER_DATA).length,
            uptime: Math.floor(process.uptime()),
            environment: process.env.NODE_ENV || 'development',
            features: [
                'Certificate aggregation',
                'Portfolio management',
                'Real-time sync simulation',
                'Professional display'
            ]
        });
    } catch (error) {
        res.status(500).json({
            status: 'unhealthy',
            error: error.message,
            timestamp: new Date().toISOString()
        });
    }
});

// Get all available users
app.get('/api/users', async (req, res) => {
    try {
        await simulateDelay(300, 800);

        const users = Object.values(USER_DATA).map(user => ({
            id: user.id,
            name: user.name,
            email: user.email,
            totalCertificates: user.certificates?.length || 0,
            totalHours: user.totalHours || user.certificates?.reduce((sum, cert) => sum + (cert.hours || 0), 0) || 0,
            joinDate: user.joinDate,
            location: user.location,
            profileImage: user.profileImage || `https://via.placeholder.com/150x150/2563eb/white?text=${user.name.charAt(0)}`
        }));

        res.json({
            success: true,
            data: users,
            count: users.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: 'Failed to retrieve users',
            timestamp: new Date().toISOString()
        });
    }
});

// Main endpoint: Get certificates for a specific user
app.get('/api/certificates/:userid', async (req, res) => {
    try {
        const { userid } = req.params;
        const {
            platform,
            category,
            sortBy = 'newest',
            search,
            limit,
            offset = 0,
            includeExpired = 'true'
        } = req.query;

        // Input validation
        if (!userid || userid.trim() === '') {
            return res.status(400).json({
                success: false,
                error: 'Bad Request',
                message: 'User ID is required',
                timestamp: new Date().toISOString()
            });
        }

        // Simulate realistic network delay
        await simulateDelay();

        // Find user in data
        const user = USER_DATA[userid.toLowerCase()];
        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'Not Found',
                message: `User with ID '${userid}' not found`,
                availableUsers: Object.keys(USER_DATA),
                timestamp: new Date().toISOString()
            });
        }

        // Process and format certificates
        let certificates = (user.certificates || []).map(formatCertificate);

        // Apply filters
        if (platform) {
            certificates = certificates.filter(cert =>
                cert.platform.toLowerCase() === platform.toLowerCase()
            );
        }

        if (category) {
            certificates = certificates.filter(cert =>
                cert.category.toLowerCase() === category.toLowerCase()
            );
        }

        if (search) {
            const searchTerm = search.toLowerCase();
            certificates = certificates.filter(cert =>
                cert.courseName.toLowerCase().includes(searchTerm) ||
                cert.institution.toLowerCase().includes(searchTerm) ||
                cert.platform.toLowerCase().includes(searchTerm) ||
                (cert.description || '').toLowerCase().includes(searchTerm) ||
                cert.skills.some(skill => skill.toLowerCase().includes(searchTerm))
            );
        }

        if (includeExpired !== 'true') {
            certificates = certificates.filter(cert => !cert.isExpired);
        }

        // Apply sorting
        certificates.sort((a, b) => {
            switch (sortBy.toLowerCase()) {
                case 'newest':
                    return new Date(b.completionDate) - new Date(a.completionDate);
                case 'oldest':
                    return new Date(a.completionDate) - new Date(b.completionDate);
                case 'platform':
                    return a.platform.localeCompare(b.platform);
                case 'name':
                    return a.courseName.localeCompare(b.courseName);
                case 'hours':
                    return (b.hours || 0) - (a.hours || 0);
                default:
                    return 0;
            }
        });

        // Apply pagination
        const total = certificates.length;
        const offsetNum = parseInt(offset) || 0;
        const limitNum = parseInt(limit) || certificates.length;

        if (limitNum > 0) {
            certificates = certificates.slice(offsetNum, offsetNum + limitNum);
        }

        // Calculate statistics
        const allCerts = (user.certificates || []).map(formatCertificate);
        const stats = {
            totalCertificates: allCerts.length,
            filteredCertificates: total,
            returnedCertificates: certificates.length,
            totalHours: allCerts.reduce((sum, cert) => sum + (cert.hours || 0), 0),
            platforms: [...new Set(allCerts.map(cert => cert.platform))],
            categories: [...new Set(allCerts.map(cert => cert.category).filter(Boolean))],
            verificationStatus: {
                verified: allCerts.filter(cert => cert.verificationStatus === 'Verified').length,
                pending: allCerts.filter(cert => cert.verificationStatus === 'Pending').length,
                expired: allCerts.filter(cert => cert.isExpired).length
            },
            recentCertificates: allCerts.filter(cert => cert.isRecent).length,
            skillsCount: [...new Set(allCerts.flatMap(cert => cert.skills || []))].length
        };

        // Prepare user profile
        const userProfile = {
            id: user.id,
            name: user.name,
            email: user.email,
            joinDate: user.joinDate,
            profileImage: user.profileImage || `https://via.placeholder.com/150x150/2563eb/white?text=${user.name.charAt(0)}`,
            bio: user.bio || `Professional with ${allCerts.length} verified certificates and ${stats.totalHours} hours of learning`,
            location: user.location || 'Global',
            linkedin: user.linkedin,
            website: user.website,
            totalCertificates: allCerts.length,
            totalHours: stats.totalHours,
            memberSince: Math.floor((new Date() - new Date(user.joinDate)) / (1000 * 60 * 60 * 24))
        };

        // Enhanced response
        res.json({
            success: true,
            data: {
                user: userProfile,
                certificates: certificates,
                statistics: stats,
                pagination: {
                    offset: offsetNum,
                    limit: limitNum,
                    total: total,
                    hasMore: offsetNum + limitNum < total,
                    totalPages: Math.ceil(total / (limitNum || 1))
                },
                filters: {
                    platform,
                    category,
                    search,
                    sortBy,
                    includeExpired
                }
            },
            timestamp: new Date().toISOString()
        });

        console.log(`[${new Date().toISOString()}] GET /api/certificates/${userid} - ${certificates.length}/${total} certificates returned`);

    } catch (error) {
        console.error('Error fetching certificates:', error);
        res.status(500).json({
            success: false,
            error: 'Internal Server Error',
            message: 'An unexpected error occurred while retrieving certificates',
            timestamp: new Date().toISOString()
        });
    }
});

// Global search across users and certificates
app.get('/api/search', async (req, res) => {
    try {
        const { q: query, type = 'all', limit = 50 } = req.query;

        if (!query || query.trim() === '') {
            return res.status(400).json({
                success: false,
                error: 'Search query is required',
                timestamp: new Date().toISOString()
            });
        }

        await simulateDelay(300, 800);

        const searchTerm = query.toLowerCase();
        const results = {
            users: [],
            certificates: [],
            skills: [],
            platforms: []
        };

        // Search through all users and their certificates
        Object.values(USER_DATA).forEach(user => {
            // Search users
            if (type === 'all' || type === 'users') {
                if (
                    user.name.toLowerCase().includes(searchTerm) ||
                    user.email.toLowerCase().includes(searchTerm) ||
                    (user.bio || '').toLowerCase().includes(searchTerm) ||
                    (user.location || '').toLowerCase().includes(searchTerm)
                ) {
                    results.users.push({
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        bio: user.bio,
                        location: user.location,
                        totalCertificates: user.certificates?.length || 0,
                        profileImage: user.profileImage
                    });
                }
            }

            // Search certificates
            if (type === 'all' || type === 'certificates') {
                (user.certificates || []).forEach(cert => {
                    if (
                        cert.courseName.toLowerCase().includes(searchTerm) ||
                        cert.platform.toLowerCase().includes(searchTerm) ||
                        cert.institution.toLowerCase().includes(searchTerm) ||
                        (cert.description || '').toLowerCase().includes(searchTerm) ||
                        cert.skills.some(skill => skill.toLowerCase().includes(searchTerm))
                    ) {
                        results.certificates.push({
                            ...formatCertificate(cert),
                            userName: user.name,
                            userId: user.id
                        });
                    }
                });
            }
        });

        // Apply limit
        const limitNum = parseInt(limit) || 50;
        results.users = results.users.slice(0, limitNum);
        results.certificates = results.certificates.slice(0, limitNum);

        res.json({
            success: true,
            data: results,
            query: query,
            type: type,
            totalResults: results.users.length + results.certificates.length,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Error in search:', error);
        res.status(500).json({
            success: false,
            error: 'Search failed',
            message: 'An error occurred while searching',
            timestamp: new Date().toISOString()
        });
    }
});

// Serve static files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Catch-all for undefined API endpoints
app.get('/api/*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'API endpoint not found',
        message: `The endpoint ${req.path} does not exist`,
        availableEndpoints: [
            'GET /api/health',
            'GET /api/users',
            'GET /api/certificates/:userid',
            'GET /api/search'
        ],
        timestamp: new Date().toISOString()
    });
});

// Start server
const server = app.listen(PORT, () => {
    console.log(`\n🚀 CertiFolio Pro API Server v2.0.0`);
    console.log(`═══════════════════════════════════════════════════════`);
    console.log(`📍 Server: http://localhost:${PORT}`);
    console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);

    console.log(`\n🔗 Available Endpoints:`);
    console.log(`   GET /api/users - List all users`);
    console.log(`   GET /api/certificates/:userid - Get user certificates`);
    console.log(`   GET /api/search?q=term - Global search`);

    console.log(`\n💡 Demo Users: ${Object.keys(USER_DATA).join(', ')}`);
    console.log(`📊 Total Users: ${Object.keys(USER_DATA).length}`);
    console.log(`📜 Total Certificates: ${Object.values(USER_DATA).reduce((sum, user) => sum + (user.certificates?.length || 0), 0)}`);

    console.log(`\n⭐ Frontend: http://localhost:${PORT}`);
    console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🎯 Ready for requests!`);
    console.log(`═══════════════════════════════════════════════════════\n`);
});

module.exports = app;