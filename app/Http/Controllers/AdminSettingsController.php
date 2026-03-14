<?php

namespace App\Http\Controllers;

use App\Models\AppSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class AdminSettingsController extends Controller
{
    private function allowedTabs(): array
    {
        return ['profile', 'business', 'delivery', 'payments'];
    }

    private function resolveTab(?string $tab): string
    {
        return in_array($tab, $this->allowedTabs(), true) ? $tab : 'profile';
    }

    private function defaultDeliveryZones(): array
    {
        return [
            [
                'name' => 'Mingora',
                'description' => 'Main City Area',
                'free_delivery' => true,
            ],
            [
                'name' => 'Islampur',
                'description' => 'Base Operations Area',
                'free_delivery' => true,
            ],
            [
                'name' => 'Marghazar',
                'description' => 'Tourist & Residential Area',
                'free_delivery' => false,
            ],
        ];
    }

    private function settings(): AppSetting
    {
        $settings = AppSetting::query()->first();

        if ($settings) {
            return $settings;
        }

        return AppSetting::query()->create([
            'store_name' => 'Zeb Food Bank',
            'store_address' => 'Islampur, Swat, KP, Pakistan',
            'contact_phone' => '+92 946 000000',
            'business_email' => 'contact@zebfoodbank.org',
            'service_hours' => '11:00 AM - 11:00 PM Daily',
            'delivery_zones' => $this->defaultDeliveryZones(),
            'cash_on_delivery_enabled' => true,
            'online_payment_enabled' => false,
            'online_payment_label' => 'Stripe / JazzCash',
            'online_payment_notes' => 'Enable online payments after connecting your preferred gateway.',
        ]);
    }

    private function serializeSettings(AppSetting $settings): array
    {
        return [
            'business' => [
                'store_name' => $settings->store_name,
                'store_address' => $settings->store_address,
                'contact_phone' => $settings->contact_phone,
                'business_email' => $settings->business_email,
                'service_hours' => $settings->service_hours,
            ],
            'delivery' => [
                'zones' => collect($settings->delivery_zones ?: [])->values()->all(),
            ],
            'payments' => [
                'cash_on_delivery_enabled' => (bool) $settings->cash_on_delivery_enabled,
                'online_payment_enabled' => (bool) $settings->online_payment_enabled,
                'online_payment_label' => $settings->online_payment_label,
                'online_payment_notes' => $settings->online_payment_notes,
            ],
        ];
    }

    private function deleteAvatarFile(?string $avatarPath): void
    {
        if (! $avatarPath) {
            return;
        }

        $absolutePath = public_path(ltrim($avatarPath, '/'));

        if (File::exists($absolutePath)) {
            File::delete($absolutePath);
        }
    }

    private function storeAvatar(Request $request): ?string
    {
        if (! $request->hasFile('avatar')) {
            return null;
        }

        $directory = public_path('uploads/avatars');

        if (! File::isDirectory($directory)) {
            File::makeDirectory($directory, 0755, true);
        }

        $file = $request->file('avatar');
        $filename = uniqid('avatar_', true).'.'.$file->getClientOriginalExtension();
        $file->move($directory, $filename);

        return '/uploads/avatars/'.$filename;
    }

    public function show(Request $request): Response
    {
        $settings = $this->settings();
        $user = $request->user();

        return Inertia::render('Admin/Settings', [
            'activeTab' => $this->resolveTab($request->query('tab')),
            'profile' => [
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'avatar_path' => $user->avatar_path,
            ],
            'settings' => $this->serializeSettings($settings),
        ]);
    }

    public function updateProfile(Request $request): RedirectResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
            'phone' => ['nullable', 'string', 'max:50'],
            'avatar' => ['nullable', 'image', 'max:2048'],
            'remove_avatar' => ['nullable', 'boolean'],
            'current_password' => ['nullable', 'string'],
            'password' => ['nullable', 'confirmed', Password::min(8)->letters()->numbers()],
        ]);

        if ($request->filled('password')) {
            if (! $request->filled('current_password')) {
                return back()->withErrors([
                    'current_password' => 'Enter your current password to set a new one.',
                ]);
            }

            if (! Hash::check((string) $request->input('current_password'), $user->password)) {
                return back()->withErrors([
                    'current_password' => 'The current password is incorrect.',
                ]);
            }
        }

        $updates = [
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'] ?? null,
        ];

        if ($request->boolean('remove_avatar')) {
            $this->deleteAvatarFile($user->avatar_path);
            $updates['avatar_path'] = null;
        }

        if ($request->hasFile('avatar')) {
            $newAvatarPath = $this->storeAvatar($request);
            $this->deleteAvatarFile($user->avatar_path);
            $updates['avatar_path'] = $newAvatarPath;
        }

        if ($request->filled('password')) {
            $updates['password'] = Hash::make((string) $request->input('password'));
        }

        $user->update($updates);

        return redirect()
            ->route('admin.settings', ['tab' => 'profile'])
            ->with('success', 'Profile settings updated successfully.');
    }

    public function updateBusiness(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'store_name' => ['required', 'string', 'max:255'],
            'store_address' => ['required', 'string', 'max:1000'],
            'contact_phone' => ['required', 'string', 'max:50'],
            'business_email' => ['required', 'string', 'email', 'max:255'],
            'service_hours' => ['required', 'string', 'max:255'],
        ]);

        $this->settings()->update($validated);

        return redirect()
            ->route('admin.settings', ['tab' => 'business'])
            ->with('success', 'Business information updated successfully.');
    }

    public function updateDelivery(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'delivery_zones' => ['nullable', 'array'],
            'delivery_zones.*.name' => ['nullable', 'string', 'max:255'],
            'delivery_zones.*.description' => ['nullable', 'string', 'max:255'],
            'delivery_zones.*.free_delivery' => ['nullable', 'boolean'],
        ]);

        $zones = collect($validated['delivery_zones'] ?? [])
            ->map(function (array $zone) {
                return [
                    'name' => trim((string) ($zone['name'] ?? '')),
                    'description' => trim((string) ($zone['description'] ?? '')),
                    'free_delivery' => ! empty($zone['free_delivery']),
                ];
            })
            ->filter(fn (array $zone) => $zone['name'] !== '')
            ->values()
            ->all();

        $this->settings()->update([
            'delivery_zones' => $zones,
        ]);

        return redirect()
            ->route('admin.settings', ['tab' => 'delivery'])
            ->with('success', 'Delivery zones updated successfully.');
    }

    public function updatePayments(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'cash_on_delivery_enabled' => ['nullable', 'boolean'],
            'online_payment_enabled' => ['nullable', 'boolean'],
            'online_payment_label' => ['nullable', 'string', 'max:255'],
            'online_payment_notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $this->settings()->update([
            'cash_on_delivery_enabled' => $request->boolean('cash_on_delivery_enabled'),
            'online_payment_enabled' => $request->boolean('online_payment_enabled'),
            'online_payment_label' => $validated['online_payment_label'] ?? null,
            'online_payment_notes' => $validated['online_payment_notes'] ?? null,
        ]);

        return redirect()
            ->route('admin.settings', ['tab' => 'payments'])
            ->with('success', 'Payment settings updated successfully.');
    }
}
