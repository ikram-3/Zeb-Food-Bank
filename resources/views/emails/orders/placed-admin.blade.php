@component('mail::message')
# New Order Received

A new customer order has been placed.

@component('mail::panel')
Order: {{ $order->order_number }}  
Customer: {{ $order->customer_name }}  
Email: {{ $order->customer_email }}  
Phone: {{ $order->customer_phone ?: 'Not provided' }}  
Total: Rs. {{ number_format((float) $order->total, 2) }}
@endcomponent

@component('mail::button', ['url' => url('/admin/order-management')])
Open Order Management
@endcomponent

{{ config('app.name') }}
@endcomponent
