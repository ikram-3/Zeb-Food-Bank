<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Mail\PasswordResetOtpMail;
use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PasswordResetOtpController extends Controller
{
    private function pendingEmailKey(): string
    {
        return 'password_reset.pending_email';
    }

    private function verifiedEmailKey(): string
    {
        return 'password_reset.verified_email';
    }

    private function verifiedAtKey(): string
    {
        return 'password_reset.verified_at';
    }

    private function otpLifetimeMinutes(): int
    {
        return 10;
    }

    private function verifiedLifetimeMinutes(): int
    {
        return 15;
    }

    public function create(): Response
    {
        return Inertia::render('Auth/ForgotPassword', [
            'status' => session('status'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->merge([
            'email' => $request->input('email') ?: $request->session()->get($this->pendingEmailKey()),
        ]);

        $validated = $request->validate([
            'email' => ['required', 'email', 'exists:users,email'],
        ], [
            'email.exists' => 'We could not find an account with that email address.',
        ]);

        $user = User::where('email', $validated['email'])->firstOrFail();
        $otp = (string) random_int(100000, 999999);

        DB::table('password_resets')->where('email', $user->email)->delete();
        DB::table('password_resets')->insert([
            'email' => $user->email,
            'token' => Hash::make($otp),
            'created_at' => now(),
        ]);

        $request->session()->forget([
            $this->verifiedEmailKey(),
            $this->verifiedAtKey(),
        ]);
        $request->session()->put($this->pendingEmailKey(), $user->email);

        try {
            Mail::to($user->email)->send(new PasswordResetOtpMail($user, $otp, $this->otpLifetimeMinutes()));
        } catch (\Throwable $exception) {
            report($exception);
        }

        return redirect()
            ->route('password.otp.verify')
            ->with('status', 'A 6-digit OTP has been sent to your email address.');
    }

    public function showVerifyForm(Request $request): Response|RedirectResponse
    {
        $email = $request->session()->get($this->pendingEmailKey());

        if (! $email) {
            return redirect()->route('password.request');
        }

        return Inertia::render('Auth/VerifyResetOtp', [
            'emailLabel' => $this->maskEmail($email),
            'status' => session('status'),
        ]);
    }

    public function verify(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'otp' => ['required', 'digits:6'],
        ]);

        $email = $request->session()->get($this->pendingEmailKey());

        if (! $email) {
            return redirect()
                ->route('password.request')
                ->with('status', 'Start the reset process again and request a new OTP.');
        }

        $resetRecord = DB::table('password_resets')->where('email', $email)->first();

        if (! $resetRecord) {
            throw ValidationException::withMessages([
                'otp' => ['No active OTP was found for this email. Request a new code.'],
            ]);
        }

        if (now()->diffInMinutes($resetRecord->created_at) >= $this->otpLifetimeMinutes()) {
            DB::table('password_resets')->where('email', $email)->delete();
            $request->session()->forget($this->pendingEmailKey());

            throw ValidationException::withMessages([
                'otp' => ['This OTP has expired. Request a new one and try again.'],
            ]);
        }

        if (! Hash::check($validated['otp'], $resetRecord->token)) {
            throw ValidationException::withMessages([
                'otp' => ['The OTP you entered is incorrect.'],
            ]);
        }

        $request->session()->put($this->verifiedEmailKey(), $email);
        $request->session()->put($this->verifiedAtKey(), now()->timestamp);
        $request->session()->forget($this->pendingEmailKey());

        return redirect()
            ->route('password.reset')
            ->with('status', 'OTP verified. Set your new password below.');
    }

    public function showResetForm(Request $request): Response|RedirectResponse
    {
        $email = $request->session()->get($this->verifiedEmailKey());

        if (! $email || ! $this->hasVerifiedSession($request, $email)) {
            return redirect()
                ->route('password.request')
                ->with('status', 'Verify your email OTP first before setting a new password.');
        }

        return Inertia::render('Auth/ResetPassword', [
            'emailLabel' => $this->maskEmail($email),
            'status' => session('status'),
        ]);
    }

    public function updatePassword(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);

        $email = $request->session()->get($this->verifiedEmailKey());

        if (! $email || ! $this->hasVerifiedSession($request, $email)) {
            throw ValidationException::withMessages([
                'password' => ['Your verification session expired. Request a new OTP and try again.'],
            ]);
        }

        $user = User::where('email', $email)->firstOrFail();
        $user->forceFill([
            'password' => Hash::make($validated['password']),
            'remember_token' => Str::random(60),
        ])->save();

        event(new PasswordReset($user));

        DB::table('password_resets')->where('email', $email)->delete();
        $request->session()->forget([
            $this->pendingEmailKey(),
            $this->verifiedEmailKey(),
            $this->verifiedAtKey(),
        ]);

        return redirect()
            ->route('login')
            ->with('status', 'Password updated successfully. You can now sign in.');
    }

    private function hasVerifiedSession(Request $request, string $email): bool
    {
        $verifiedEmail = $request->session()->get($this->verifiedEmailKey());
        $verifiedAt = $request->session()->get($this->verifiedAtKey());

        if ($verifiedEmail !== $email || ! $verifiedAt) {
            return false;
        }

        return now()->diffInMinutes(Carbon::createFromTimestamp((int) $verifiedAt)) < $this->verifiedLifetimeMinutes();
    }

    private function maskEmail(string $email): string
    {
        [$localPart, $domain] = explode('@', $email);
        $visiblePrefix = Str::substr($localPart, 0, min(2, strlen($localPart)));
        $maskedLocal = $visiblePrefix.str_repeat('*', max(strlen($localPart) - strlen($visiblePrefix), 2));

        return $maskedLocal.'@'.$domain;
    }
}
