Zeb Food Bank

Order Received

Hello {{ $order->customer_name }},

Your order {{ $order->order_number }} has been received successfully.

Order Date: {{ optional($order->placed_at ?: $order->created_at)->format('F d, Y') }}
Status: {{ ucfirst($order->status) }}
Payment Method: {{ ucwords(str_replace('_', ' ', $order->payment_method)) }}
Payment Status: {{ ucfirst($order->payment_status) }}

Customer Details
- Name: {{ $order->customer_name }}
- Phone: {{ $order->customer_phone ?: 'Not provided' }}
- Address: {{ $order->delivery_address ?: 'Not provided' }}

Items
@foreach($order->items as $item)
- {{ $item['name'] }} x {{ $item['quantity'] }} = Rs. {{ number_format((float) $item['line_total'], 2) }}
@endforeach

Subtotal: Rs. {{ number_format((float) $order->subtotal, 2) }}
Delivery Fee: Rs. {{ number_format((float) $order->delivery_fee, 2) }}
Donation: Rs. {{ number_format((float) $order->donation_amount, 2) }}
Total: Rs. {{ number_format((float) $order->total, 2) }}

Support:
{{ route('support') }}

Contact Us:
{{ route('contact.us') }}

Thank you for ordering with Zeb Food Bank.
