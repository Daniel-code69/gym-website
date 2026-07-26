const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'IronForge Fitness API',
      version: '1.0.0',
      description: 'REST API for IronForge Fitness Gym Management System',
      contact: {
        name: 'IronForge Fitness',
        url: 'https://ironforgefitness.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
        cookieAuth: {
          type: 'apiKey',
          in: 'cookie',
          name: 'token',
        },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Error message' },
          },
        },
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            phone: { type: 'string' },
            gender: { type: 'string' },
            age: { type: 'number' },
            role: { type: 'string', enum: ['user', 'admin'] },
            membership: { type: 'string' },
            membershipStatus: { type: 'string' },
            profileImage: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Trainer: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            specialization: { type: 'string' },
            experience: { type: 'number' },
            description: { type: 'string' },
            image: { type: 'string' },
            socialLinks: {
              type: 'object',
              properties: {
                facebook: { type: 'string' },
                twitter: { type: 'string' },
                instagram: { type: 'string' },
                linkedin: { type: 'string' },
              },
            },
          },
        },
        MembershipPlan: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            duration: { type: 'string' },
            price: { type: 'number' },
            benefits: { type: 'array', items: { type: 'string' } },
            featured: { type: 'boolean' },
          },
        },
        Class: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            trainer: { type: 'string' },
            day: { type: 'string' },
            startTime: { type: 'string' },
            endTime: { type: 'string' },
            capacity: { type: 'number' },
            description: { type: 'string' },
          },
        },
        Booking: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            user: { type: 'string' },
            trainer: { type: 'string' },
            class: { type: 'string' },
            bookingDate: { type: 'string', format: 'date' },
            bookingTime: { type: 'string' },
            status: { type: 'string', enum: ['pending', 'confirmed', 'cancelled', 'completed'] },
          },
        },
        Contact: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            phone: { type: 'string' },
            subject: { type: 'string' },
            message: { type: 'string' },
            isRead: { type: 'boolean' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
        Gallery: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            image: { type: 'string' },
          },
        },
        Announcement: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            title: { type: 'string' },
            description: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
    paths: {
      '/api/health': {
        get: {
          tags: ['Health'],
          summary: 'Health check endpoint',
          responses: {
            200: { description: 'Server is running' },
          },
        },
      },
      '/api/auth/register': {
        post: {
          tags: ['Authentication'],
          summary: 'Register a new user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['name', 'email', 'password'],
                  properties: {
                    name: { type: 'string' },
                    email: { type: 'string' },
                    password: { type: 'string', minLength: 6 },
                    phone: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: 'User registered successfully' },
            400: { description: 'Validation error' },
          },
        },
      },
      '/api/auth/login': {
        post: {
          tags: ['Authentication'],
          summary: 'Login user',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['email', 'password'],
                  properties: {
                    email: { type: 'string' },
                    password: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: 'Login successful' },
            401: { description: 'Invalid credentials' },
          },
        },
      },
      '/api/auth/logout': {
        post: {
          tags: ['Authentication'],
          summary: 'Logout user',
          responses: { 200: { description: 'Logged out' } },
        },
      },
      '/api/auth/me': {
        get: {
          tags: ['Authentication'],
          summary: 'Get current user profile',
          security: [{ bearerAuth: [] }],
          responses: {
            200: { description: 'User profile' },
            401: { description: 'Not authorized' },
          },
        },
      },
      '/api/auth/profile': {
        put: {
          tags: ['Authentication'],
          summary: 'Update profile',
          security: [{ bearerAuth: [] }],
          requestBody: {
            content: {
              'multipart/form-data': {
                schema: {
                  type: 'object',
                  properties: {
                    name: { type: 'string' },
                    phone: { type: 'string' },
                    gender: { type: 'string' },
                    age: { type: 'number' },
                    image: { type: 'string', format: 'binary' },
                  },
                },
              },
            },
          },
          responses: { 200: { description: 'Profile updated' } },
        },
      },
      '/api/auth/change-password': {
        put: {
          tags: ['Authentication'],
          summary: 'Change password',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['currentPassword', 'newPassword'],
                  properties: {
                    currentPassword: { type: 'string' },
                    newPassword: { type: 'string', minLength: 6 },
                  },
                },
              },
            },
          },
          responses: { 200: { description: 'Password changed' } },
        },
      },
      '/api/auth/forgot-password': {
        post: {
          tags: ['Authentication'],
          summary: 'Send password reset email',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['email'],
                  properties: { email: { type: 'string' } },
                },
              },
            },
          },
          responses: { 200: { description: 'Reset email sent' } },
        },
      },
      '/api/auth/reset-password/{token}': {
        put: {
          tags: ['Authentication'],
          summary: 'Reset password with token',
          parameters: [
            { name: 'token', in: 'path', required: true, schema: { type: 'string' } },
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['password'],
                  properties: { password: { type: 'string', minLength: 6 } },
                },
              },
            },
          },
          responses: { 200: { description: 'Password reset' } },
        },
      },
      '/api/users': {
        get: {
          tags: ['Users'],
          summary: 'Get all users (admin)',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Users list' } },
        },
      },
      '/api/users/{id}': {
        get: {
          tags: ['Users'],
          summary: 'Get user by ID (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'User details' } },
        },
        put: {
          tags: ['Users'],
          summary: 'Update user (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'User updated' } },
        },
        delete: {
          tags: ['Users'],
          summary: 'Delete user (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'User deleted' } },
        },
      },
      '/api/users/{id}/approve-membership': {
        put: {
          tags: ['Users'],
          summary: 'Approve user membership (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Membership approved' } },
        },
      },
      '/api/trainers': {
        get: {
          tags: ['Trainers'],
          summary: 'Get all trainers',
          responses: { 200: { description: 'Trainers list' } },
        },
        post: {
          tags: ['Trainers'],
          summary: 'Create trainer (admin)',
          security: [{ bearerAuth: [] }],
          responses: { 201: { description: 'Trainer created' } },
        },
      },
      '/api/trainers/{id}': {
        get: {
          tags: ['Trainers'],
          summary: 'Get trainer by ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Trainer details' } },
        },
        put: {
          tags: ['Trainers'],
          summary: 'Update trainer (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Trainer updated' } },
        },
        delete: {
          tags: ['Trainers'],
          summary: 'Delete trainer (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Trainer deleted' } },
        },
      },
      '/api/classes': {
        get: {
          tags: ['Classes'],
          summary: 'Get all classes',
          parameters: [
            { name: 'day', in: 'query', schema: { type: 'string' } },
          ],
          responses: { 200: { description: 'Classes list' } },
        },
        post: {
          tags: ['Classes'],
          summary: 'Create class (admin)',
          security: [{ bearerAuth: [] }],
          responses: { 201: { description: 'Class created' } },
        },
      },
      '/api/classes/{id}': {
        get: {
          tags: ['Classes'],
          summary: 'Get class by ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Class details' } },
        },
        put: {
          tags: ['Classes'],
          summary: 'Update class (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Class updated' } },
        },
        delete: {
          tags: ['Classes'],
          summary: 'Delete class (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Class deleted' } },
        },
      },
      '/api/memberships': {
        get: {
          tags: ['Memberships'],
          summary: 'Get all membership plans',
          responses: { 200: { description: 'Membership plans' } },
        },
        post: {
          tags: ['Memberships'],
          summary: 'Create membership plan (admin)',
          security: [{ bearerAuth: [] }],
          responses: { 201: { description: 'Plan created' } },
        },
      },
      '/api/memberships/{id}': {
        get: {
          tags: ['Memberships'],
          summary: 'Get membership plan by ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Plan details' } },
        },
        put: {
          tags: ['Memberships'],
          summary: 'Update membership plan (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Plan updated' } },
        },
        delete: {
          tags: ['Memberships'],
          summary: 'Delete membership plan (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Plan deleted' } },
        },
      },
      '/api/bookings': {
        get: {
          tags: ['Bookings'],
          summary: 'Get user bookings',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Bookings list' } },
        },
        post: {
          tags: ['Bookings'],
          summary: 'Create booking',
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['bookingDate', 'bookingTime'],
                  properties: {
                    trainer: { type: 'string' },
                    class: { type: 'string' },
                    bookingDate: { type: 'string', format: 'date' },
                    bookingTime: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: { 201: { description: 'Booking created' } },
        },
      },
      '/api/bookings/{id}': {
        get: {
          tags: ['Bookings'],
          summary: 'Get booking by ID',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Booking details' } },
        },
        delete: {
          tags: ['Bookings'],
          summary: 'Delete booking',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Booking deleted' } },
        },
      },
      '/api/bookings/{id}/cancel': {
        put: {
          tags: ['Bookings'],
          summary: 'Cancel booking',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Booking cancelled' } },
        },
      },
      '/api/contact': {
        get: {
          tags: ['Contact'],
          summary: 'Get all messages (admin)',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Messages list' } },
        },
        post: {
          tags: ['Contact'],
          summary: 'Send contact message',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['name', 'email', 'subject', 'message'],
                  properties: {
                    name: { type: 'string' },
                    email: { type: 'string' },
                    phone: { type: 'string' },
                    subject: { type: 'string' },
                    message: { type: 'string' },
                  },
                },
              },
            },
          },
          responses: { 201: { description: 'Message sent' } },
        },
      },
      '/api/contact/{id}/read': {
        put: {
          tags: ['Contact'],
          summary: 'Mark message as read (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Message marked as read' } },
        },
      },
      '/api/contact/{id}': {
        get: {
          tags: ['Contact'],
          summary: 'Get message by ID (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Message details' } },
        },
        delete: {
          tags: ['Contact'],
          summary: 'Delete message (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Message deleted' } },
        },
      },
      '/api/gallery': {
        get: {
          tags: ['Gallery'],
          summary: 'Get all gallery items',
          responses: { 200: { description: 'Gallery items' } },
        },
        post: {
          tags: ['Gallery'],
          summary: 'Create gallery item (admin)',
          security: [{ bearerAuth: [] }],
          responses: { 201: { description: 'Gallery item created' } },
        },
      },
      '/api/gallery/{id}': {
        get: {
          tags: ['Gallery'],
          summary: 'Get gallery item by ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Gallery item' } },
        },
        put: {
          tags: ['Gallery'],
          summary: 'Update gallery item (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Gallery item updated' } },
        },
        delete: {
          tags: ['Gallery'],
          summary: 'Delete gallery item (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Gallery item deleted' } },
        },
      },
      '/api/announcements': {
        get: {
          tags: ['Announcements'],
          summary: 'Get all announcements',
          responses: { 200: { description: 'Announcements' } },
        },
        post: {
          tags: ['Announcements'],
          summary: 'Create announcement (admin)',
          security: [{ bearerAuth: [] }],
          responses: { 201: { description: 'Announcement created' } },
        },
      },
      '/api/announcements/{id}': {
        get: {
          tags: ['Announcements'],
          summary: 'Get announcement by ID',
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Announcement details' } },
        },
        put: {
          tags: ['Announcements'],
          summary: 'Update announcement (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Announcement updated' } },
        },
        delete: {
          tags: ['Announcements'],
          summary: 'Delete announcement (admin)',
          security: [{ bearerAuth: [] }],
          parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
          responses: { 200: { description: 'Announcement deleted' } },
        },
      },
      '/api/dashboard/stats': {
        get: {
          tags: ['Dashboard'],
          summary: 'Get dashboard statistics (admin)',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Dashboard stats' } },
        },
      },
      '/api/dashboard/recent-activity': {
        get: {
          tags: ['Dashboard'],
          summary: 'Get recent activity (admin)',
          security: [{ bearerAuth: [] }],
          responses: { 200: { description: 'Recent activity' } },
        },
      },
    },
  },
  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
