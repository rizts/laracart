<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Daily Sales Report</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #d4edda;
            border: 1px solid #c3e6cb;
            border-radius: 5px;
            padding: 20px;
            margin-bottom: 20px;
        }
        .header h1 {
            margin: 0;
            color: #155724;
            font-size: 24px;
        }
        .summary {
            background-color: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: 5px;
            padding: 20px;
            margin-bottom: 20px;
        }
        .summary-item {
            display: inline-block;
            margin: 10px 20px 10px 0;
        }
        .summary-item strong {
            display: block;
            font-size: 12px;
            color: #666;
            margin-bottom: 5px;
        }
        .summary-item span {
            display: block;
            font-size: 24px;
            color: #155724;
            font-weight: bold;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        th, td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #ddd;
        }
        th {
            background-color: #f8f9fa;
            font-weight: bold;
            color: #155724;
        }
        tr:hover {
            background-color: #f8f9fa;
        }
        .footer {
            margin-top: 30px;
            text-align: center;
            color: #666;
            font-size: 12px;
        }
        .no-sales {
            text-align: center;
            padding: 40px;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>📊 Daily Sales Report</h1>
        <p style="margin: 5px 0 0 0; color: #155724;">{{ now()->format('l, F d, Y') }}</p>
    </div>
    
    <div class="summary">
        <h2 style="margin-top: 0;">Summary</h2>
        <div class="summary-item">
            <strong>TOTAL ORDERS</strong>
            <span>{{ $totalOrders }}</span>
        </div>
        <div class="summary-item">
            <strong>TOTAL SALES</strong>
            <span>Rp {{ number_format($totalSales, 0, ',', '.') }}</span>
        </div>
    </div>
    
    @if(count($productsSold) > 0)
        <h2>Products Sold Today</h2>
        <table>
            <thead>
                <tr>
                    <th>Product Name</th>
                    <th>Quantity Sold</th>
                    <th>Revenue</th>
                    <th>Remaining Stock</th>
                </tr>
            </thead>
            <tbody>
                @foreach($productsSold as $item)
                <tr>
                    <td>{{ $item['product']->name }}</td>
                    <td>{{ $item['quantity'] }} units</td>
                    <td>Rp {{ number_format($item['revenue'], 0, ',', '.') }}</td>
                    <td>{{ $item['product']->stock_quantity }} units</td>
                </tr>
                @endforeach
            </tbody>
        </table>
        
        <h2>Order Details</h2>
        <table>
            <thead>
                <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Amount</th>
                    <th>Time</th>
                </tr>
            </thead>
            <tbody>
                @foreach($orders as $order)
                <tr>
                    <td>#{{ $order->id }}</td>
                    <td>{{ $order->user->name }}</td>
                    <td>{{ $order->orderItems->count() }}</td>
                    <td>Rp {{ number_format($order->total_amount, 0, ',', '.') }}</td>
                    <td>{{ $order->created_at->format('H:i') }}</td>
                </tr>
                @endforeach
            </tbody>
        </table>
    @else
        <div class="no-sales">
            <p>No sales were recorded today.</p>
        </div>
    @endif
    
    <div class="footer">
        <p>This is an automated daily report. Please do not reply.</p>
        <p>E-commerce System © {{ date('Y') }}</p>
    </div>
</body>
</html>