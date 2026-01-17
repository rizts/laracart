<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Low Stock Alert</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #f8d7da;
            border: 1px solid #f5c6cb;
            border-radius: 5px;
            padding: 20px;
            margin-bottom: 20px;
        }
        .header h1 {
            margin: 0;
            color: #721c24;
            font-size: 24px;
        }
        .content {
            background-color: #fff;
            border: 1px solid #ddd;
            border-radius: 5px;
            padding: 20px;
        }
        .product-details {
            margin: 20px 0;
        }
        .product-details p {
            margin: 10px 0;
        }
        .stock-warning {
            background-color: #fff3cd;
            border: 1px solid #ffeaa7;
            border-radius: 5px;
            padding: 15px;
            margin: 20px 0;
        }
        .footer {
            margin-top: 30px;
            text-align: center;
            color: #666;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>⚠️ Low Stock Alert</h1>
    </div>
    
    <div class="content">
        <p>Hello Admin,</p>
        
        <p>This is an automated notification to inform you that a product in your inventory is running low on stock.</p>
        
        <div class="product-details">
            <h2>Product Details:</h2>
            <p><strong>Product Name:</strong> {{ $product->name }}</p>
            <p><strong>Current Stock:</strong> {{ $product->stock_quantity }} units</p>
            <p><strong>Price:</strong> Rp {{ number_format($product->price, 0, ',', '.') }}</p>
            @if($product->description)
            <p><strong>Description:</strong> {{ $product->description }}</p>
            @endif
        </div>
        
        <div class="stock-warning">
            <strong>Action Required:</strong> Please consider restocking this product to avoid running out of inventory.
        </div>
        
        <p>Thank you for your attention to this matter.</p>
        
        <p>Best regards,<br>E-commerce System</p>
    </div>
    
    <div class="footer">
        <p>This is an automated email. Please do not reply.</p>
    </div>
</body>
</html>