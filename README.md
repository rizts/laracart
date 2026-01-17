# E-Commerce Shopping Cart System

A simple e-commerce shopping cart system built with Laravel 12 and React using Inertia.js.

## Features

- **User Authentication**: Built with Laravel Breeze (React)
- **Product Browsing**: View all available products with stock information
- **Shopping Cart**: Add, update, and remove items from cart
- **Order Management**: Place orders and view order history
- **Low Stock Notifications**: Automated email alerts when products run low on stock
- **Daily Sales Report**: Scheduled email reports sent to admin every evening

## Tech Stack

- **Backend**: Laravel 12.x
- **Frontend**: React 19 with TypeScript and Inertia.js
- **Styling**: Tailwind CSS
- **Database**: MySQL
- **Queue**: Database driver
- **Mail**: Log driver (for testing)

## Requirements

- PHP 8.2 or higher
- Composer
- Node.js 20+ & NPM
- MySQL 8.0+
- TypeScript (included in project)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-cart
   ```

2. **Install dependencies**
   ```bash
   composer install
   npm install
   ```

3. **Environment configuration**
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Database configuration**
   
   Update `.env` file:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=ecommerce_cart
   DB_USERNAME=root
   DB_PASSWORD=
   
   QUEUE_CONNECTION=database
   
   MAIL_MAILER=log
   MAIL_FROM_ADDRESS=noreply@ecommerce.test
   MAIL_FROM_NAME="${APP_NAME}"
   ```

5. **Create database**
   ```bash
   mysql -u root -p
   CREATE DATABASE ecommerce_cart;
   exit;
   ```

6. **Run migrations and seeders**
   ```bash
   php artisan migrate
   php artisan db:seed
   ```

7. **Build assets**
   ```bash
   npm run build
   # or for development with hot reload
   npm run dev
   ```

8. **Start the application**
   ```bash
   # Terminal 1: Laravel server
   php artisan serve
   
   # Terminal 2: Queue worker
   php artisan queue:work
   ```

9. **Access the application**
   
   Open browser and navigate to: `http://localhost:8000`

## Default Users

After seeding, you can login with:

- **Admin User**
  - Email: `admin@ecommerce.test`
  - Password: `password`

- **Regular User**
  - Email: `user@ecommerce.test`
  - Password: `password`

## Key Features

### 1. Product Management

- Products are displayed with name, price, description, and stock quantity
- Stock status indicators (Available, Low Stock, Out of Stock)
- Automatic low stock detection (≤ 5 units)

### 2. Shopping Cart

- Add products to cart (authenticated users only)
- Update quantities with stock validation
- Remove items from cart
- Real-time cart total calculation
- Cart persists in database (not session)

### 3. Order Processing

- Checkout converts cart to order
- Stock quantity automatically decremented
- Order history tracking
- Detailed order view with all items

### 4. Low Stock Notifications

- Triggered when stock drops to 5 or below
- Sent via Laravel Queue
- Email notification to admin user
- Automatic dispatch during checkout

### 5. Daily Sales Report

- Scheduled to run every evening at 6:00 PM
- Comprehensive sales summary
- Product-wise breakdown
- Total orders and revenue
- Sent to admin email

## Testing

### Laravel Backend Testing

The application includes comprehensive unit and feature tests using PestPHP:

```bash
# Run all Laravel tests
php artisan test

# Run only unit tests
php artisan test --testsuite=Unit

# Run only feature tests
php artisan test --testsuite=Feature

# Run tests with coverage
php artisan test --coverage
```

The test suite includes:
- **Unit Tests**: Testing individual models (User, Product, Cart, Order, OrderItem) and their methods
- **Feature Tests**: Testing controller endpoints and business logic flows
- **Model Tests**: Validating model relationships, accessors, mutators, and scopes

### React Frontend Testing

The React components and pages are tested using Jest and React Testing Library:

```bash
# Run all React tests
npm run test

# Run React tests in watch mode
npm run test:watch

# Run React tests with coverage
npm run test:coverage

# Run specific test file
npm run test -- resources/js/__tests__/ComponentName.test.tsx
```

The frontend test suite includes:
- **Unit Tests**: Testing individual React components (Buttons, Inputs, Labels, etc.)
- **Integration Tests**: Testing page components and their interactions
- **Component Tests**: Validating component behavior, props, and user interactions

### Test Structure

#### Laravel Tests (`tests/`)
- `Unit/`: Model and utility function tests
- `Feature/`: Controller and endpoint tests

#### React Tests (`resources/js/__tests__/`)
- Component-specific tests (e.g., `PrimaryButton.test.tsx`)
- Page integration tests (e.g., `DashboardPage.test.tsx`)

### Test Coverage

Both backend and frontend tests aim for high coverage of:
- Business logic validation
- Data integrity checks
- User interface interactions
- Error handling scenarios
- Edge cases and boundary conditions

### Continuous Integration

To run all tests (both Laravel and React):

```bash
# Run Laravel tests
php artisan test

# Run React tests
npm run test
```

### Test Low Stock Notification

```bash
php artisan test:low-stock
```

This will send notifications for all products with stock ≤ 5.

### Test Daily Sales Report

```bash
php artisan test:daily-report
```

This will generate and send today's sales report immediately.

### View Email Logs

All emails are logged to:
```
storage/logs/laravel.log
```

## Scheduled Tasks

The application includes a scheduled task for daily sales reports:

```php
// Runs daily at 6:00 PM
$schedule->job(new SendDailySalesReport())
    ->dailyAt('18:00')
    ->timezone('Asia/Jakarta');
```

### Setup Cron Job (Production)

Add to crontab:
```bash
* * * * * cd /path-to-your-project && php artisan schedule:run >> /dev/null 2>&1
```

### Test Schedule Locally

```bash
php artisan schedule:run
```

## Queue Worker

The application uses queues for background jobs:

### Development
```bash
php artisan queue:work
```

### Production (with Supervisor)

Create `/etc/supervisor/conf.d/laravel-worker.conf`:
```ini
[program:laravel-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /path/to/app/artisan queue:work --sleep=3 --tries=3
autostart=true
autorestart=true
user=www-data
numprocs=2
redirect_stderr=true
stdout_logfile=/path/to/app/storage/logs/worker.log
```

Then:
```bash
sudo supervisorctl reread
sudo supervisorctl update
sudo supervisorctl start laravel-worker:*
```

## Project Structure

```
ecommerce-cart/
├── app/
│   ├── Console/
│   │   └── Commands/          # Custom artisan commands
│   ├── Http/
│   │   └── Controllers/        # Application controllers
│   ├── Jobs/                   # Queue jobs
│   ├── Mail/                   # Mailable classes
│   └── Models/                 # Eloquent models
├── bootstrap/
│   ├── app.php                 # App configuration
│   └── providers.php           # Providers configuration
├── database/
│   ├── migrations/             # Database migrations
│   └── seeders/                # Database seeders
├── resources/
│   ├── js/
│   │   ├── Components/         # React components
│   │   ├── Layouts/            # Layout components
│   │   ├── Pages/              # Page components (Products, Cart, Orders)
│   │   └── types/              # TypeScript type definitions
│   └── views/
│       └── emails/             # Email blade templates
└── routes/
    └── web.php                 # Web routes
```

## Laravel 12 Features Used

- **New Starter Kits**: Using React starter kit with Inertia.js, React 19, TypeScript, and Tailwind CSS
- **TypeScript Support**: Full TypeScript integration for type-safe frontend development
- **Improved Queue System**: Database queue driver for background jobs
- **Task Scheduling**: Cron-based scheduling for daily reports
- **Eloquent ORM**: Advanced relationships and query optimization
- **Mail System**: Configurable mail driver (log for development, SMTP for production)

## API Endpoints

All routes require authentication:

- `GET /products` - List all products
- `GET /products/{id}` - View product details
- `GET /cart` - View cart
- `POST /cart` - Add item to cart
- `PATCH /cart/{id}` - Update cart item quantity
- `DELETE /cart/{id}` - Remove item from cart
- `POST /checkout` - Checkout and create order
- `GET /orders` - List user orders
- `GET /orders/{id}` - View order details

## Development

### Run in development mode

```bash
# Terminal 1: Start Laravel server
php artisan serve

# Terminal 2: Start Vite dev server
npm run dev

# Terminal 3: Start queue worker
php artisan queue:work
```

### Clear caches

```bash
php artisan config:clear
php artisan cache:clear
php artisan view:clear
php artisan route:clear
```

### Reset database

```bash
php artisan migrate:fresh --seed
```

## License

This project is open-source and available under the [MIT license](LICENSE).

## Support

For issues or questions, please open an issue on the GitHub repository.
