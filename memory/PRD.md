# Ahmed Sales - Wholesale Forest Products Website

## Original Problem Statement
Create a website for wholesale forest products business (Ahmed Sales) dealing with products like gond, gugle, honey, salai, musli, etc. Features needed:
- Product showcase with real images
- Customer inquiry system (email, WhatsApp, database)
- About section with firm & GST details
- Retail packaged products with prices
- Admin panel for managing product images and prices
- Natural green/soothing design theme

## User Information
- **Firm Name**: Ahmed Sales
- **Contact**: 7470337992, ahmedsalestms@gmail.com
- **Products**: Salai, Gond, Gugle, Honey, Musli and others
- **Theme**: Natural green/soothing colors
- **Target**: Dealers nationwide (B2B)

## Architecture

### Frontend (Completed - Mock Data)
- React with shadcn/ui components
- Pages: Home, Products, Retail, About, Contact
- Features:
  - Hero section with company logo and branding
  - Wholesale products catalog with category filters
  - Product detail modal with real image galleries
  - Retail products with pricing
  - Contact form with WhatsApp integration
  - Company information and GST details
  - Responsive design with natural green theme

### Backend (Pending)
- FastAPI with MongoDB
- REST APIs for:
  - Product management (CRUD)
  - Image upload and management
  - Inquiry submission and retrieval
  - Email notifications
  - Admin authentication

### Database Schema (Planned)
```
products:
  - id, name, category, description
  - displayImage, realImages[]
  - minOrder, packaging, uses
  - isRetail, price (for retail products)

inquiries:
  - id, name, email, phone, company
  - product, quantity, message
  - createdAt, status

admin_users:
  - id, email, passwordHash
  - role, createdAt
```

## Implementation Status

### ✅ Completed (2025-02-07)
**Frontend with Mock Data:**
- Home page with hero section, stats, and CTA
- Products page with filtering and detail modals
- Retail products page with pricing
- About page with company story and certifications
- Contact page with inquiry form and WhatsApp
- Header with navigation and contact info
- Footer with address and quick links
- Mock data for all products and company info

### 🔄 Next Phase - Backend Development

#### API Contracts

**1. Products API**
```
GET    /api/products              - Get all wholesale products
GET    /api/products/:id          - Get single product
POST   /api/products              - Create product (admin)
PUT    /api/products/:id          - Update product (admin)
DELETE /api/products/:id          - Delete product (admin)
POST   /api/products/:id/images   - Upload product images (admin)

GET    /api/retail-products       - Get all retail products
```

**2. Inquiries API**
```
POST   /api/inquiries             - Submit inquiry (send email + save to DB)
GET    /api/inquiries             - Get all inquiries (admin)
PUT    /api/inquiries/:id/status  - Update inquiry status (admin)
```

**3. Admin API**
```
POST   /api/admin/login           - Admin login
POST   /api/admin/logout          - Admin logout
GET    /api/admin/verify          - Verify admin token
```

**4. Image Upload API**
```
POST   /api/upload                - Upload images to server
DELETE /api/upload/:filename      - Delete uploaded image
```

### Mock Data to Replace
Current mock data in `/app/frontend/src/data/mockData.js`:
- `wholesaleProducts` - Replace with API call to `/api/products`
- `retailProducts` - Replace with API call to `/api/retail-products`
- `companyInfo` - Can remain static or move to API for admin editing

### Frontend-Backend Integration Plan
1. Create API service layer in frontend
2. Replace mock imports with API calls
3. Add loading states and error handling
4. Connect inquiry form to backend API
5. Add admin authentication routes
6. Create admin dashboard for product/price management

## Next Action Items (P0)
1. Build backend APIs for products and inquiries
2. Implement image upload functionality
3. Add email notification service for inquiries
4. Create admin authentication system
5. Build admin panel for product/image/price management
6. Integrate frontend with backend APIs
7. Test end-to-end functionality

## P1 Features (Future)
- WhatsApp API integration for automated messages
- Product search and advanced filtering
- Order tracking system
- Customer dashboard
- Analytics for admin

## P2 Features (Optional)
- Multi-language support
- SMS notifications
- Product comparison feature
- Customer testimonials section
- Blog/News section
