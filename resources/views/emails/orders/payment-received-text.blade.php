Payment Received - Zeb Food Bank

Hello {{ $order->customer_name }},

Payment for your order {{ $order->order_number }} has been confirmed successfully.

Amount Paid: Rs. {{ number_format((float) $order->total, 2) }}
Payment Method: {{ ucwords(str_replace('_', ' ', $order->payment_method)) }}
Confirmed At: {{ optional($order->updated_at ?: $order->created_at)->format('F d, Y h:i A') }}
Current Status: {{ ucfirst($order->status) }}

We will continue processing your order and keep you updated.

Support: {{ route('support') }}
Contact: {{ route('contact.us') }}

Zeb Food Bank
