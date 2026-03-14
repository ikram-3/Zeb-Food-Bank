@php
    $logoPath = public_path('images/logo.png');
    $logoSrc = isset($message) && file_exists($logoPath)
        ? $message->embed($logoPath)
        : url('/images/logo.png');
@endphp
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Reset OTP</title>
</head>
<body style="margin:0;padding:0;background:#f8f8f5;font-family:'Plus Jakarta Sans',Arial,sans-serif;color:#0f172a;">
    <div style="max-width:640px;margin:0 auto;padding:32px 20px;">
        <div style="background:#ffffff;border:1px solid #f5e57b;border-radius:24px;overflow:hidden;box-shadow:0 20px 50px rgba(15,23,42,0.08);">
            <div style="background:linear-gradient(135deg,#ffd900 0%,#ffe970 100%);padding:28px 32px;">
                <div style="display:flex;align-items:center;gap:14px;">
                    <img src="{{ $logoSrc }}" alt="Zeb Food Bank" style="width:48px;height:48px;border-radius:14px;object-fit:cover;background:#ffffff;border:1px solid rgba(255,255,255,0.65);">
                    <div>
                        <p style="margin:0;font-size:12px;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;color:#475569;">Password Recovery</p>
                        <h1 style="margin:4px 0 0;font-size:24px;line-height:1.2;font-weight:800;color:#111827;">Zeb Food Bank</h1>
                    </div>
                </div>
            </div>

            <div style="padding:32px;">
                <p style="margin:0 0 12px;font-size:15px;color:#475569;">Hello {{ $user->name }},</p>
                <h2 style="margin:0 0 12px;font-size:28px;line-height:1.2;font-weight:800;color:#111827;">Use this OTP to reset your password</h2>
                <p style="margin:0 0 24px;font-size:15px;line-height:1.7;color:#475569;">
                    We received a request to reset your account password. Enter the one-time password below in the reset form.
                    This code will expire in {{ $expiresInMinutes }} minutes.
                </p>

                <div style="margin:0 0 24px;padding:20px;border-radius:20px;background:#fff8cc;border:1px solid #fde68a;text-align:center;">
                    <p style="margin:0 0 8px;font-size:12px;font-weight:800;letter-spacing:0.22em;text-transform:uppercase;color:#64748b;">Your OTP Code</p>
                    <p style="margin:0;font-size:38px;line-height:1;font-weight:800;letter-spacing:0.28em;color:#111827;">{{ $otp }}</p>
                </div>

                <p style="margin:0 0 10px;font-size:14px;line-height:1.7;color:#475569;">
                    If you did not request this change, you can ignore this email. Your current password will remain unchanged.
                </p>
                <p style="margin:0;font-size:14px;line-height:1.7;color:#475569;">
                    For help, contact our support team at <a href="mailto:support@zebfoodbank.com" style="color:#111827;font-weight:700;text-decoration:none;">support@zebfoodbank.com</a>.
                </p>
            </div>
        </div>
    </div>
</body>
</html>
