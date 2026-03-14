@component('mail::message')
# Order Completed

Hello {{ $order->customer_name }},

Your order **{{ $order->order_number }}** has been completed.

We appreciate your support and hope to serve you again soon.

@component('mail::panel')
Final Total: Rs. {{ number_format((float) $order->total, 2) }}
@endcomponent

Thanks,<br>
{{ config('app.name') }}
@endcomponent
