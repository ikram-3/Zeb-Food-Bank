@component('mail::message')
# Welcome to Zeb Food Bank

Hello {{ $user->name }},

Your account has been created successfully. You can now sign in, manage orders, track your activity, and receive updates from Zeb Food Bank.

@component('mail::button', ['url' => url('/dashboard')])
Open Your Dashboard
@endcomponent

If you did not create this account, contact our support team immediately.

Thanks,<br>
{{ config('app.name') }}
@endcomponent
