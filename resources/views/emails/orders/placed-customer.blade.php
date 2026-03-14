@php
    $orderDate = optional($order->placed_at ?: $order->created_at)->format('F d, Y');
    $statusLabel = ucfirst($order->status);
    $paymentMethodLabel = ucwords(str_replace('_', ' ', $order->payment_method));
    $paymentStatusLabel = ucfirst($order->payment_status);
    $supportUrl = route('support');
    $contactUrl = route('contact.us');
    $logoPath = public_path('images/logo.png');
    $logoSrc = isset($message) && file_exists($logoPath)
        ? $message->embed($logoPath)
        : url('/images/logo.png');
    $heroImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXIhgz1EcMQgZyJEHjVFJ9octG9Slayao_9RzxYP0WytmSeJrH5druzLCEwTrTgxB8pY1muM-z0fbkoDYRBzaBesU1necuMa2nGhQjrqv2WZv4YnD9vkKmmR-3chmfVJZ8VrdovOWeauPUpm2YdeFYiSaI8ANGAdg_UeiAdQHBmvRT7smksVc2BZ-uyW3FnC1k0FcQJz9ZREu8NzMr5Yv1Ta1sfXopkeJu3M0XBMavCnEBn2DBiFH77QZTtyTZOOs1ucbAmexBA7g';
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Zeb Food Bank Order Confirmation</title>
</head>
<body style="margin:0; padding:0; background-color:#f8f8f5; color:#0f172a; font-family:'Plus Jakarta Sans', Arial, sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8f8f5; margin:0; padding:24px 0;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:960px; background-color:#ffffff; border-radius:24px; overflow:hidden; box-shadow:0 10px 30px rgba(15, 23, 42, 0.08);">
                    <tr>
                        <td style="padding:32px; text-align:center; background-color:rgba(255, 217, 0, 0.10); border-bottom:1px solid rgba(255, 217, 0, 0.20);">
                            <div style="width:64px; height:64px; margin:0 auto 16px; border-radius:999px; background-color:#ffd900; overflow:hidden; display:flex; align-items:center; justify-content:center;">
                                <img src="{{ $logoSrc }}" alt="Zeb Food Bank" style="width:64px; height:64px; object-fit:cover; display:block;">
                            </div>
                            <h1 style="margin:0; font-size:28px; line-height:34px; font-weight:800; color:#0f172a;">Zeb Food Bank</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:32px 32px 0;">
                            <img src="{{ $heroImage }}" alt="Zeb Food Bank Order" style="width:100%; height:auto; min-height:220px; display:block; border-radius:20px; object-fit:cover; background-color:#fff5b3;">
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:32px 32px 8px;">
                            <h2 style="margin:0 0 16px; font-size:34px; line-height:40px; font-weight:800; color:#0f172a;">Order Received Successfully</h2>
                            <p style="margin:0; font-size:16px; line-height:28px; color:#475569;">
                                Hello {{ $order->customer_name }},<br>
                                Thank you for ordering with Zeb Food Bank. We received your order successfully and our team has started processing it.
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:8px 32px 0;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td valign="top" width="50%" style="padding:0 12px 0 0;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:18px;">
                                            <tr>
                                                <td style="padding:24px;">
                                                    <h3 style="margin:0 0 18px; font-size:20px; line-height:26px; font-weight:800; color:#0f172a;">Order Summary</h3>
                                                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                                        <tr>
                                                            <td style="padding:0 0 12px; font-size:14px; color:#64748b; font-weight:600;">Order ID</td>
                                                            <td align="right" style="padding:0 0 12px; font-size:14px; color:#0f172a; font-weight:800;">{{ $order->order_number }}</td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding:0 0 12px; font-size:14px; color:#64748b; font-weight:600;">Order Date</td>
                                                            <td align="right" style="padding:0 0 12px; font-size:14px; color:#0f172a;">{{ $orderDate }}</td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding:0 0 12px; font-size:14px; color:#64748b; font-weight:600;">Status</td>
                                                            <td align="right" style="padding:0 0 12px;">
                                                                <span style="display:inline-block; padding:4px 10px; border-radius:999px; background-color:rgba(255, 217, 0, 0.20); color:#7c5e00; font-size:12px; font-weight:800;">{{ $statusLabel }}</span>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding:0; font-size:14px; color:#64748b; font-weight:600;">Payment</td>
                                                            <td align="right" style="padding:0; font-size:14px; color:#0f172a; font-weight:700;">{{ $paymentMethodLabel }}</td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding:12px 0 0; font-size:14px; color:#64748b; font-weight:600;">Payment Status</td>
                                                            <td align="right" style="padding:12px 0 0; font-size:14px; color:#0f172a; font-weight:700;">{{ $paymentStatusLabel }}</td>
                                                        </tr>
                                                    </table>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                    <td valign="top" width="50%" style="padding:0 0 0 12px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border:1px solid #e2e8f0; border-radius:18px;">
                                            <tr>
                                                <td style="padding:24px;">
                                                    <h3 style="margin:0 0 18px; font-size:20px; line-height:26px; font-weight:800; color:#0f172a;">Customer Details</h3>
                                                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                                        <tr>
                                                            <td style="padding:0 0 12px; font-size:14px; color:#64748b; font-weight:600;">Name</td>
                                                            <td align="right" style="padding:0 0 12px; font-size:14px; color:#0f172a;">{{ $order->customer_name }}</td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding:0 0 12px; font-size:14px; color:#64748b; font-weight:600;">Phone</td>
                                                            <td align="right" style="padding:0 0 12px; font-size:14px; color:#0f172a;">{{ $order->customer_phone ?: 'Not provided' }}</td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding:0 0 12px; font-size:14px; color:#64748b; font-weight:600;">Email</td>
                                                            <td align="right" style="padding:0 0 12px; font-size:14px; color:#0f172a;">{{ $order->customer_email }}</td>
                                                        </tr>
                                                        <tr>
                                                            <td style="padding:0; font-size:14px; color:#64748b; font-weight:600;">Address</td>
                                                            <td align="right" style="padding:0; font-size:14px; color:#0f172a;">{{ $order->delivery_address ?: 'Not provided' }}</td>
                                                        </tr>
                                                    </table>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:28px 32px 0;">
                            <h3 style="margin:0 0 18px; font-size:22px; line-height:28px; font-weight:800; color:#0f172a;">Items in Your Order</h3>
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                                <thead>
                                    <tr>
                                        <th align="left" style="padding:14px 0; border-bottom:1px solid #e2e8f0; font-size:14px; color:#64748b; font-weight:700;">Product</th>
                                        <th align="center" style="padding:14px 0; border-bottom:1px solid #e2e8f0; font-size:14px; color:#64748b; font-weight:700;">Qty</th>
                                        <th align="right" style="padding:14px 0; border-bottom:1px solid #e2e8f0; font-size:14px; color:#64748b; font-weight:700;">Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    @foreach($order->items as $item)
                                        <tr>
                                            <td style="padding:18px 0; border-bottom:1px solid #f1f5f9;">
                                                <table role="presentation" cellpadding="0" cellspacing="0">
                                                    <tr>
                                                        <td style="width:40px; height:40px; border-radius:10px; background-color:#f8fafc; text-align:center; vertical-align:middle; color:#94a3b8; font-size:18px; font-weight:700;">•</td>
                                                        <td style="padding-left:12px; font-size:15px; color:#0f172a; font-weight:700;">{{ $item['name'] }}</td>
                                                    </tr>
                                                </table>
                                            </td>
                                            <td align="center" style="padding:18px 0; border-bottom:1px solid #f1f5f9; font-size:14px; color:#475569;">{{ $item['quantity'] }}</td>
                                            <td align="right" style="padding:18px 0; border-bottom:1px solid #f1f5f9; font-size:15px; color:#0f172a; font-weight:700;">Rs. {{ number_format((float) $item['line_total'], 2) }}</td>
                                        </tr>
                                    @endforeach
                                </tbody>
                                <tfoot>
                                    <tr>
                                        <td colspan="2" align="right" style="padding-top:20px; font-size:16px; color:#0f172a; font-weight:800;">Total Order Amount:</td>
                                        <td align="right" style="padding-top:20px; font-size:22px; color:#c08a00; font-weight:800;">Rs. {{ number_format((float) $order->total, 2) }}</td>
                                    </tr>
                                </tfoot>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:32px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border-radius:20px;">
                                <tr>
                                    <td style="padding:32px; text-align:center;">
                                        <p style="margin:0 0 24px; font-size:15px; line-height:26px; color:#64748b; max-width:520px;">
                                            We also sent this order summary to your email for reference. If you need any help regarding order status, payment, or delivery, use the buttons below.
                                        </p>
                                        <table role="presentation" cellpadding="0" cellspacing="0" align="center">
                                            <tr>
                                                <td style="padding:0 6px 12px;">
                                                    <a href="{{ $supportUrl }}" style="display:inline-block; padding:14px 26px; border-radius:999px; background-color:#ffd900; color:#23200f; font-size:15px; font-weight:800; text-decoration:none;">View Order Status</a>
                                                </td>
                                                <td style="padding:0 6px 12px;">
                                                    <a href="{{ $contactUrl }}" style="display:inline-block; padding:14px 26px; border-radius:999px; background-color:#0f172a; color:#ffffff; font-size:15px; font-weight:800; text-decoration:none;">Contact Support</a>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:0 32px 32px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #f1f5f9;">
                                <tr>
                                    <td style="padding-top:24px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td valign="top" style="padding-right:12px;">
                                                    <p style="margin:0 0 6px; font-size:16px; color:#0f172a; font-weight:800;">Zeb Food Bank</p>
                                                    <p style="margin:0; font-size:13px; color:#64748b;">Serving Swat with fast delivery and reliable service.</p>
                                                    <p style="margin:10px 0 0; font-size:12px; color:#64748b;">Main Bazar, Mingora</p>
                                                </td>
                                                <td align="right" valign="top" style="padding-left:12px;">
                                                    <p style="margin:0 0 6px; font-size:11px; color:#94a3b8; font-weight:800; letter-spacing:0.18em; text-transform:uppercase;">Delivery Areas</p>
                                                    <p style="margin:0; font-size:12px; color:#64748b;">Mingora • Islampur • Marghazar • Saidu Sharif</p>
                                                </td>
                                            </tr>
                                        </table>
                                        <p style="margin:24px 0 0; padding-top:18px; border-top:1px solid #f8fafc; text-align:center; font-size:12px; color:#94a3b8;">
                                            © {{ now()->year }} Zeb Food Bank. All rights reserved.
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
