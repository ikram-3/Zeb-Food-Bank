Zeb Food Bank

{{ $subjectLine }}

@if($recipientName)
Hello {{ $recipientName }},
@endif

{{ $bodyContent }}

Featured Offers
@foreach(($featuredProducts ?: []) as $product)
- {{ $product['name'] }} - {{ $product['price'] }}
@endforeach

Free Delivery:
Mingora, Islampur, and Marghazar

Order Now:
{{ route('order.now') }}

Contact Support:
{{ route('contact.us') }}

Privacy Policy:
{{ route('privacy.policy') }}

Unsubscribe:
mailto:support@zebfoodbank.com?subject=Unsubscribe%20Marketing%20Emails
