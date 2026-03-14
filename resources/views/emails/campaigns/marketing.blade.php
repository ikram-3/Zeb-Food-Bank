@php
    $logoUrl = url('/images/logo.png');
    $orderUrl = route('order.now');
    $privacyUrl = route('privacy.policy');
    $unsubscribeUrl = 'mailto:support@zebfoodbank.com?subject=Unsubscribe%20Marketing%20Emails';
    $contactUrl = route('contact.us');
    $heroImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZyHWO1aQNYi43g4myE4EOo33GUfAeQt95tnF1473c6KU3efLow_AKzQOgWVJUE2HO1wmC8P_HUHBR3RsGst4nUoLqzWPFqZYJ1-U6Hf9z_9qGq-9xTgtioYQvoIFbvd_vcMj4uqwnecLmHGJMChJuPqmi50wZgirUTQ5nSPFZMuN42iSkkLOPwFcHeqjAnUYqHGTOtyMdRE5ae3aKEA0n7UjSHwQz_ePUZc-RV9-u-WS9S2rkAmouM0IqFi6z32XtOrMdO2weqLE';
    $fallbackProducts = [
        [
            'name' => 'Zinger Burger',
            'price' => 'Rs. 330',
            'old_price' => 'Rs. 550',
            'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWvtjsKLXGgda2fXPC5l_tVXdjXCV5Kem3V-YArINYFF4CcVBTQfSSTXuUvZ76wqkDsbfHnSLkq4lMySKExfEH1Iq6RkwNLp2Q8Ni9rEiwYhxyOplJsLs0aN4V4x-pahXIAvAR1iyhktb6wKBDvyfzNbWwjPaDcHEGb6x7dmgp6s7LpiSbOwFS2YLO-zhm9uv4dBC8sPpWY3pj21T3cLQ8Q27rQUBPwg7kMWTlizx7lWVydCpVSB2v5BCDo8gQG3qdhqp2UO2yRes',
        ],
        [
            'name' => 'Spicy Hot Wings (10pcs)',
            'price' => 'Rs. 420',
            'old_price' => 'Rs. 700',
            'image' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkc_KoDYoHA_ZzMdzi_BcRWmNm3MoruBu7t8bRTlbJTWidkMkug4Gk2f5yawQ1vREt2lDz-0_Au0QknwtUy9Lzco21cQsgu9MIZMlkzYc8fEIMvC91TVLdnCDb_tovlrNRav_kntapNaHgNMnzBlR94IgiwmPHjP_QfSE_kaJUkHPV4FNPjsMFXireQ746edNEIK_veH5YpNx8XkiNsoOrG011mBVAh2uyTeLHh51fREge_qJFMRFws-mn6VOtUNnVL_Gt2dPQmiQ',
        ],
    ];
    $products = collect($featuredProducts)->take(2)->values();
    if ($products->count() < 2) {
        $products = collect($fallbackProducts);
    } else {
        $products = $products->map(function ($product) {
            return [
                'name' => $product['name'],
                'price' => $product['price'],
                'old_price' => null,
                'image' => $product['image'],
            ];
        });
    }
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $subjectLine }}</title>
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
                                                <td style="width:32px; height:32px; border-radius:8px; background-color:#ffd900; overflow:hidden; text-align:center; vertical-align:middle;">
                                                    <img src="{{ $logoUrl }}" alt="Zeb Food Bank" style="width:32px; height:32px; object-fit:cover; display:block;">
                                                </td>
                                                <td style="padding-left:12px; font-size:24px; font-weight:800; color:#0f172a;">
                                                    Zeb Food Bank
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                    <td align="right" valign="middle">
                                        <a href="{{ $orderUrl }}" style="display:inline-block; padding:10px 12px; margin-left:8px; border-radius:999px; background-color:rgba(255, 217, 0, 0.10); color:#0f172a; font-size:12px; font-weight:700; text-decoration:none;">Order</a>
                                        <a href="{{ $contactUrl }}" style="display:inline-block; padding:10px 12px; margin-left:8px; border-radius:999px; background-color:rgba(255, 217, 0, 0.10); color:#0f172a; font-size:12px; font-weight:700; text-decoration:none;">Support</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:16px 16px 0;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-radius:18px; overflow:hidden; background:#111827;">
                                <tr>
                                    <td style="position:relative;">
                                        <img src="{{ $heroImage }}" alt="Flash Sale" style="width:100%; height:auto; display:block;">
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:28px; background:linear-gradient(180deg, rgba(17,24,39,0.75) 0%, rgba(17,24,39,0.96) 100%);">
                                        <div style="float:right; display:inline-block; margin-bottom:12px; padding:8px 14px; border-radius:10px; background-color:#dc2626; color:#ffffff; font-size:12px; font-weight:800; text-transform:uppercase;">
                                            Limited Time Only
                                        </div>
                                        <div style="clear:both;"></div>
                                        <h1 style="margin:0; font-size:38px; line-height:42px; font-weight:800; text-transform:uppercase; letter-spacing:-0.03em; color:#ffffff;">
                                            {{ $subjectLine }}<br>
                                            <span style="color:#ffd900;">Special Offer</span>
                                        </h1>
                                        @if($recipientName)
                                            <p style="margin:18px 0 0; font-size:15px; line-height:24px; color:#ffffff;">
                                                Hello {{ $recipientName }},
                                            </p>
                                        @endif
                                        <p style="margin:12px 0 0; font-size:16px; line-height:28px; color:#e2e8f0;">
                                            {!! nl2br(e($bodyContent)) !!}
                                        </p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:20px 28px 10px;">
                            <p style="margin:0 0 16px; text-align:center; font-size:12px; font-weight:800; letter-spacing:0.22em; text-transform:uppercase; color:#64748b;">Sale Ends In</p>
                            <table role="presentation" cellpadding="0" cellspacing="0" align="center">
                                <tr>
                                    <td align="center" style="padding:0 8px;">
                                        <div style="width:64px; height:64px; border-radius:14px; background-color:#f8fafc; border-bottom:4px solid #ffd900; line-height:64px; font-size:28px; font-weight:800; color:#0f172a;">03</div>
                                        <p style="margin:8px 0 0; font-size:10px; font-weight:800; letter-spacing:0.18em; text-transform:uppercase; color:#94a3b8;">Hours</p>
                                    </td>
                                    <td style="padding-top:8px; font-size:26px; font-weight:800; color:#0f172a;">:</td>
                                    <td align="center" style="padding:0 8px;">
                                        <div style="width:64px; height:64px; border-radius:14px; background-color:#f8fafc; border-bottom:4px solid #ffd900; line-height:64px; font-size:28px; font-weight:800; color:#0f172a;">45</div>
                                        <p style="margin:8px 0 0; font-size:10px; font-weight:800; letter-spacing:0.18em; text-transform:uppercase; color:#94a3b8;">Minutes</p>
                                    </td>
                                    <td style="padding-top:8px; font-size:26px; font-weight:800; color:#0f172a;">:</td>
                                    <td align="center" style="padding:0 8px;">
                                        <div style="width:64px; height:64px; border-radius:14px; background-color:#f8fafc; border-bottom:4px solid #ffd900; line-height:64px; font-size:28px; font-weight:800; color:#0f172a;">12</div>
                                        <p style="margin:8px 0 0; font-size:10px; font-weight:800; letter-spacing:0.18em; text-transform:uppercase; color:#94a3b8;">Seconds</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:0 28px 24px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:2px dashed rgba(255,217,0,0.70); border-radius:16px; background-color:rgba(255,217,0,0.16);">
                                <tr>
                                    <td style="padding:16px; text-align:center; font-size:14px; font-weight:800; color:#0f172a;">
                                        FREE DELIVERY: <span style="font-weight:500;">Mingora, Islampur &amp; Marghazar</span>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:0 28px 28px;">
                            @foreach($products as $product)
                                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:18px; border-radius:18px; background-color:#f8fafc;">
                                    <tr>
                                        <td width="120" style="padding:16px;">
                                            <img src="{{ $product['image'] }}" alt="{{ $product['name'] }}" style="width:100px; height:100px; border-radius:16px; object-fit:cover; display:block;">
                                        </td>
                                        <td style="padding:16px 0;">
                                            <p style="margin:0; font-size:20px; font-weight:800; color:#0f172a;">{{ $product['name'] }}</p>
                                            <p style="margin:10px 0 0; font-size:28px; font-weight:800; color:#0f172a;">{{ $product['price'] }}</p>
                                            @if(!empty($product['old_price']))
                                                <p style="margin:4px 0 0; font-size:14px; color:#94a3b8; text-decoration:line-through;">{{ $product['old_price'] }}</p>
                                            @endif
                                        </td>
                                        <td align="right" style="padding:16px;">
                                            <a href="{{ $orderUrl }}" style="display:inline-block; padding:12px 18px; border-radius:999px; background-color:#ffd900; color:#23200f; font-size:13px; font-weight:800; text-decoration:none;">
                                                Order Now
                                            </a>
                                        </td>
                                    </tr>
                                </table>
                            @endforeach
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:0 28px 32px; background-color:#f8fafc; text-align:center;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td style="padding:28px 0 0;">
                                        <p style="margin:0 0 12px; font-size:12px; font-weight:800; letter-spacing:0.18em; text-transform:uppercase; color:#94a3b8;">Our Location</p>
                                        <p style="margin:0; font-size:14px; line-height:24px; color:#64748b;">
                                            Main Bazaar Islampur,<br>
                                            Swat, KP, Pakistan
                                        </p>
                                        <p style="margin:12px 0 0; font-size:14px; font-weight:800; color:#475569;">
                                            Call to Order: +92 345 1234567
                                        </p>
                                        <p style="margin:26px 0 0; padding-top:18px; border-top:1px solid #e2e8f0; font-size:11px; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:#94a3b8;">
                                            © {{ now()->year }} Zeb Food Bank. All rights reserved.
                                        </p>
                                        <p style="margin:12px 0 0;">
                                            <a href="{{ $privacyUrl }}" style="margin-right:18px; font-size:11px; font-weight:800; text-transform:uppercase; color:#94a3b8; text-decoration:underline;">Privacy Policy</a>
                                            <a href="{{ $unsubscribeUrl }}" style="font-size:11px; font-weight:800; text-transform:uppercase; color:#94a3b8; text-decoration:underline;">Unsubscribe</a>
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
