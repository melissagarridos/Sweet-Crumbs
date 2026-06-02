# 🍪 Sweet Crumbs

A modern, responsive web application for a bakery/pastry shop built with vanilla JavaScript, Tailwind CSS, and Vite. Features a complete ordering system with user authentication, product management, and order tracking.

## 🌟 Features

- **User Authentication**: Secure login and registration system
- **Product Catalog**: Browse delicious treats organized by categories (cupcakes, cakes, cookies, donuts, pancakes, ice cream, drinks, chocolate)
- **Shopping Cart**: Add items to cart with real-time quantity management
- **Order Management**: Place orders and track your purchase history
- **Admin Panel**: Complete CRUD operations for product management
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop
- **Fixed Navigation**: Top and bottom menus stay accessible while browsing
- **Real-time Updates**: Data synced with json-server backend

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript (ES Modules)
- **CSS Framework**: Tailwind CSS v4 (via @tailwindcss/vite)
- **Build Tool**: Vite
- **Backend**: json-server (REST API)
- **Icons**: Font Awesome 6.4
- **Fonts**: Inter (Google Fonts)

## 📋 Project Structure

```
Sweet-Crumbs/
├── Assets/                 # Product images and media
├── public/                 # Static assets
├── src/
│   ├── api.js             # API service layer
│   ├── auth.js            # Authentication utilities
├── views/
│   ├── login.js           # Login page
│   ├── register.js        # Registration page
│   ├── home.js            # Main dashboard
│   ├── menu.js            # Product listing
│   ├── cart.js            # Shopping cart
│   ├── categories.js      # Category filters
│   ├── admin.js           # Admin panel
│   ├── orders.js          # Order history
│   ├── user.js            # User profile
│   ├── create.js          # Create event form
│   ├── edit.js            # Edit event form
│   └── not-found.js       # 404 page
├── index.html             # Main HTML
├── router.js              # SPA router
├── style.css              # Tailwind imports
├── db.json                # json-server database
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Sweet-Crumbs
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

1. Start json-server in one terminal:
```bash
npm run json-server
```

2. Start the development server in another terminal:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📝 Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run json-server` - Start json-server with db.json

## 🔐 Demo Credentials

### Admin Account
- **Username**: admin
- **Password**: 1234

### Visitor Account
- **Username**: mary
- **Password**: 1234

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Color Palette

- **Primary**: Pink (#EC7063 / #FDA3A6)
- **Secondary**: Gray (#6B7280)
- **Background**: Light Gray (#F1F5F9)
- **Accent**: Red (for logout/danger actions)

## 🗄️ Database Schema

### Users
- `id`: Unique identifier
- `username`: User's login name (lowercase)
- `password`: User password
- `email`: User email
- `role`: User role (admin/visitor)

### Products
- `id`: Product ID
- `name`: Product name
- `category`: Product category
- `image`: Product image path
- `description`: Product description
- `rating`: Product rating (0-5)
- `price`: Product price
- `popular`: Boolean for popular products
- `capacity`: Available quantity
- `available`: Current availability

### Orders
- `id`: Order ID
- `userId`: User who placed the order
- `username`: User's name
- `items`: Array of ordered items with quantity
- `total`: Order total amount
- `date`: Order timestamp
- `status`: Order status (completed/pending)

### Registrations
- `id`: Registration ID
- `userId`: User ID
- `productId`: Product ID
- `status`: Registration status
- `note`: Additional notes

## 🔄 API Endpoints

### Users
- `GET /users` - Get all users
- `GET /users?username={username}` - Search user by username
- `POST /users` - Create new user

### Products
- `GET /products` - Get all products
- `GET /products/{id}` - Get product by ID
- `POST /products` - Create product (admin)
- `PATCH /products/{id}` - Update product (admin)
- `DELETE /products/{id}` - Delete product (admin)

### Orders
- `GET /orders` - Get all orders
- `GET /orders?userId={userId}` - Get user's orders
- `POST /orders` - Create new order

## 🛡️ Features in Detail

### Authentication
- Username and password validation
- Session stored in localStorage
- Automatic redirect for unauthorized access
- Case-insensitive username matching

### Shopping Cart
- Add/remove items from cart
- Adjust quantities
- Real-time total calculation
- Order confirmation and tracking

### Admin Panel
- Add, edit, and delete products
- Product image upload
- Manage categories and pricing
- View all system orders (admin only)

### User Profile
- View order history with details
- Order status tracking
- Purchase summaries

## 🎯 Key User Flows

1. **New User**: Register → Verify email → Browse products → Add to cart → Checkout → View orders
2. **Admin**: Login → Dashboard → Manage products → View all orders → Track inventory
3. **Returning User**: Login → View recommendations → Quick checkout → Order confirmation

## 🐛 Known Issues & Future Enhancements

- [ ] Email verification for new accounts
- [ ] Payment gateway integration
- [ ] User reviews and ratings
- [ ] Advanced search and filtering
- [ ] Order cancellation/refund system
- [ ] Inventory management alerts
- [ ] Push notifications for order updates

## 📄 License

This project is part of an educational initiative. Feel free to use it as a reference for learning modern web development.

## 👨‍💻 Development Notes

### Code Style
- Follows ESM module standards
- Uses template literals for HTML
- Event delegation for dynamic content
- Responsive design first approach

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🤝 Contributing

Contributions are welcome! Feel free to open issues and pull requests for improvements.

## ✨ Credits

- **Icons**: [Font Awesome](https://fontawesome.com/)
- **Fonts**: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)
- **CSS Framework**: [Tailwind CSS](https://tailwindcss.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Backend**: [json-server](https://github.com/typicode/json-server)

---

**Made with 🍪 and ❤️ for bakery lovers worldwide**
