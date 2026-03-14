@php
    $logoUrl = url('/images/logo.png');
    $orderUrl = route('order.now');
    $menuUrl = route('menu.page');
    $visitUrl = route('visit.us');
    $privacyUrl = route('privacy.policy');
    $unsubscribeUrl = 'mailto:support@zebfoodbank.com?subject=Unsubscribe%20Newsletter';
    $heroImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCOFtNm0tzytXivDPMwTbysRwEo72bnnrCaOHmLB6Y9lQCaQG7Ef2oDVoGw7dCJdYQCL6-LwgsFLyrW2VdtbrEuO1ZcO5n2l2scPuucBa0pX6XSIcEocLTHpIyav4dIn91nUSRSAtDQB3DHi5g8lBFNtt4kyW8zZJBKZ28fan3D4arqoQBQVeQ7KuVgCkCXkjuVYwRjUKwlqc_y6AbB3ZXbZbTCk1-jj5kwmOfvXlkZ2HNBHBDfcQe9oylDdAUlz2C0YWXUDE-Jlo';
    $zingerImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZL0z6FaO8g7_xPOI87gM5y1tqziFSkr79siKagQpSu6fylL9RUZXaN0B4xyMSSO9wKZxxFAUi3KWxfpEODHAc9lxDCMb7465uap6cbVlGhUFQaKo1jqSMUqnKiwHehghbedPkEQQTqAG3DUmLOLHFgUoFg3V-FzvYzPffeB8pA-FOIY0LzWqbVVKUrZ07WvrHoInDZROpI_ZSN-n3FI-aEYjStaKgpGiTffdzxcfPPUBOup4_2WE7RwQmZbojjVTQjRFual0cyRo';
    $wingsImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCo_2OwOyjB4SWYJX8QXVeN9x_8KAcVXprOtnshWCSJfMAH3B4sotvPvnLosOiyVKTDc-90EiztBwae86AXaxvvUAV-qdlOHYpHChlW_EiszX6hOE60vSIXJDIgIpEFxXw--_1yYc48vuK13J1UnL9FHckEPQpv0YgbX3W3XrSJjL-gJF_hx59sNiCEAYlTpc_IZuyFPX9YRUi-HUH6UMgtV7K0KYF19L2YwSoeaPc3jJPWYLhxS7th0E-4zBM5hP9JlbnlD7Jbiw';
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Zeb Food Bank Weekly Deals</title>
</head>
<body style="margin:0; padding:0; background-color:#f8f8f5; color:#0f172a; font-family:'Plus Jakarta Sans', Arial, sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8f8f5; margin:0; padding:32px 0;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; background-color:#ffffff; border:1px solid #e2e8f0; border-radius:22px; overflow:hidden; box-shadow:0 18px 40px rgba(15, 23, 42, 0.10);">
                    <tr>
                        <td style="padding:24px 28px; border-bottom:1px solid #f1f5f9;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td valign="middle">
                                        <table role="presentation" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="width:40px; height:40px; border-radius:999px; background-color:#ffd900; overflow:hidden; text-align:center; vertical-align:middle;">
                                                    <img src="{{ $logoUrl }}" alt="Zeb Food Bank" style="width:40px; height:40px; object-fit:cover; display:block;">
                                                </td>
                                                <td style="padding-left:12px; font-size:24px; font-weight:800; color:#0f172a;">
                                                    Zeb Food Bank
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                    <td align="right" valign="middle">
                                        <a href="{{ $orderUrl }}" style="display:inline-block; padding:10px 12px; margin-left:8px; border-radius:999px; background-color:#f8fafc; color:#0f172a; font-size:12px; font-weight:700; text-decoration:none;">Order</a>
                                        <a href="{{ $menuUrl }}" style="display:inline-block; padding:10px 12px; margin-left:8px; border-radius:999px; background-color:#f8fafc; color:#0f172a; font-size:12px; font-weight:700; text-decoration:none;">Menu</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <img src="{{ $heroImage }}" alt="Weekly Deals" style="width:100%; height:auto; display:block;">
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:30px 28px 10px; background-color:#111827; text-align:center;">
                            <h1 style="margin:0; font-size:40px; line-height:46px; font-weight:800; color:#ffffff;">
                                Weekly Deals<br><span style="color:#ffd900;">are Here!</span>
                            </h1>
                            <p style="margin:16px auto 0; max-width:420px; font-size:17px; line-height:28px; color:#cbd5e1;">
                                Savor the best flavors in town with our exclusive limited-time offers.
                            </p>
                            <a href="{{ $orderUrl }}" style="display:inline-block; margin-top:24px; padding:14px 28px; border-radius:999px; background-color:#ffd900; color:#23200f; font-size:18px; font-weight:800; text-decoration:none;">
                                Order Now
                            </a>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:30px 28px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td valign="middle">
                                        <h3 style="margin:0; font-size:28px; line-height:34px; font-weight:800; color:#0f172a;">Featured Menu</h3>
                                    </td>
                                    <td align="right" valign="middle">
                                        <a href="{{ $menuUrl }}" style="font-size:14px; font-weight:700; color:#c08a00; text-decoration:none;">View All</a>
                                    </td>
                                </tr>
                            </table>

                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;">
                                <tr>
                                    <td width="50%" valign="top" style="padding-right:10px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="border:1px solid #f1f5f9; border-radius:18px; overflow:hidden;">
                                                    <img src="{{ $zingerImage }}" alt="Zinger Burger" style="width:100%; height:auto; display:block;">
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding-top:14px;">
                                                    <p style="margin:0; font-size:20px; font-weight:800; color:#0f172a;">Zinger Burger</p>
                                                    <p style="margin:6px 0 0; font-size:14px; color:#64748b;">Rs. 450</p>
                                                    <a href="{{ $orderUrl }}" style="display:block; margin-top:14px; padding:12px 16px; border-radius:12px; background-color:rgba(255, 217, 0, 0.12); color:#0f172a; font-size:14px; font-weight:800; text-align:center; text-decoration:none;">
                                                        Order
                                                    </a>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                    <td width="50%" valign="top" style="padding-left:10px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="border:1px solid #f1f5f9; border-radius:18px; overflow:hidden;">
                                                    <img src="{{ $wingsImage }}" alt="Hot Wings" style="width:100%; height:auto; display:block;">
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style="padding-top:14px;">
                                                    <p style="margin:0; font-size:20px; font-weight:800; color:#0f172a;">Hot Wings (6pcs)</p>
                                                    <p style="margin:6px 0 0; font-size:14px; color:#64748b;">Rs. 350</p>
                                                    <a href="{{ $orderUrl }}" style="display:block; margin-top:14px; padding:12px 16px; border-radius:12px; background-color:rgba(255, 217, 0, 0.12); color:#0f172a; font-size:14px; font-weight:800; text-align:center; text-decoration:none;">
                                                        Order
                                                    </a>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px; border:2px dashed rgba(255, 217, 0, 0.50); border-radius:18px; background-color:rgba(255, 217, 0, 0.16);">
                                <tr>
                                    <td style="padding:22px;">
                                        <table role="presentation" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="width:48px; height:48px; border-radius:999px; background-color:#ffd900; text-align:center; vertical-align:middle; font-size:18px; font-weight:800; color:#23200f;">
                                                    GO
                                                </td>
                                                <td style="padding-left:16px;">
                                                    <p style="margin:0 0 4px; font-size:24px; font-weight:800; color:#0f172a;">Free Delivery!</p>
                                                    <p style="margin:0; font-size:14px; line-height:24px; color:#334155;">
                                                        Enjoy free delivery in <strong>Mingora, Islampur, and Marghazar</strong> on all orders over Rs. 1000.
                                                    </p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px;">
                                <tr>
                                    <td width="50%" valign="top" style="padding-right:8px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border-radius:18px;">
                                            <tr>
                                                <td style="padding:24px; text-align:center;">
                                                    <p style="margin:0 0 10px; font-size:32px; line-height:32px;">%</p>
                                                    <p style="margin:0 0 8px; font-size:20px; font-weight:800; color:#0f172a;">Exclusive Offers</p>
                                                    <p style="margin:0 0 16px; font-size:14px; line-height:22px; color:#64748b;">Stay subscribed for weekly deals, limited-time combos, and launch alerts.</p>
                                                    <a href="{{ $menuUrl }}" style="display:block; padding:12px 16px; border-radius:12px; background-color:#0f172a; color:#ffffff; font-size:14px; font-weight:800; text-decoration:none;">
                                                        Browse Offers
                                                    </a>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                    <td width="50%" valign="top" style="padding-left:8px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border-radius:18px;">
                                            <tr>
                                                <td style="padding:24px; text-align:center;">
                                                    <p style="margin:0 0 10px; font-size:32px; line-height:32px;">+</p>
                                                    <p style="margin:0 0 8px; font-size:20px; font-weight:800; color:#0f172a;">Visit Shop</p>
                                                    <p style="margin:0 0 16px; font-size:14px; line-height:22px; color:#64748b;">Located at the heart of Islampur Market with fast service and fresh food every day.</p>
                                                    <a href="{{ $visitUrl }}" style="display:block; padding:12px 16px; border-radius:12px; background-color:#ffd900; color:#23200f; font-size:14px; font-weight:800; text-decoration:none;">
                                                        Get Directions
                                                    </a>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:28px; text-align:center; background-color:#f8fafc; border-top:1px solid #f1f5f9;">
                            <table role="presentation" cellpadding="0" cellspacing="0" align="center">
                                <tr>
                                    <td style="padding:0 8px;">
                                        <a href="https://facebook.com" style="display:inline-block; padding:10px 14px; border-radius:999px; background-color:#eef2f7; color:#475569; font-size:12px; font-weight:700; text-decoration:none;">Facebook</a>
                                    </td>
                                    <td style="padding:0 8px;">
                                        <a href="https://instagram.com" style="display:inline-block; padding:10px 14px; border-radius:999px; background-color:#eef2f7; color:#475569; font-size:12px; font-weight:700; text-decoration:none;">Instagram</a>
                                    </td>
                                    <td style="padding:0 8px;">
                                        <a href="https://x.com" style="display:inline-block; padding:10px 14px; border-radius:999px; background-color:#eef2f7; color:#475569; font-size:12px; font-weight:700; text-decoration:none;">X</a>
                                    </td>
                                </tr>
                            </table>
                            <p style="margin:20px 0 6px; font-size:14px; color:#64748b;">© {{ now()->year }} Zeb Food Bank. All rights reserved.</p>
                            <p style="margin:0 auto; max-width:320px; font-size:12px; line-height:20px; color:#94a3b8;">
                                You are receiving this because you subscribed with <strong>{{ $subscriber->email }}</strong> on our website or at our shop.
                            </p>
                            <table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin-top:16px;">
                                <tr>
                                    <td style="padding:0 10px;">
                                        <a href="{{ $unsubscribeUrl }}" style="font-size:11px; font-weight:800; letter-spacing:0.14em; text-transform:uppercase; color:#94a3b8; text-decoration:underline;">Unsubscribe</a>
                                    </td>
                                    <td style="padding:0 10px;">
                                        <a href="{{ $privacyUrl }}" style="font-size:11px; font-weight:800; letter-spacing:0.14em; text-transform:uppercase; color:#94a3b8; text-decoration:underline;">Privacy Policy</a>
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
