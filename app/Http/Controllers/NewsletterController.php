<?php

namespace App\Http\Controllers;

use App\Mail\NewsletterSubscribedMail;
use App\Models\NewsletterSubscriber;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class NewsletterController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|string|email|max:255',
        ]);

        $subscriber = NewsletterSubscriber::firstOrNew([
            'email' => $validated['email'],
        ]);

        $subscriber->fill([
            'is_active' => true,
            'subscribed_at' => now(),
        ]);
        $subscriber->save();

        try {
            Mail::to($subscriber->email)->send(new NewsletterSubscribedMail($subscriber));
        } catch (\Throwable $exception) {
            report($exception);
        }

        return back()->with('success', 'Newsletter subscription confirmed. Check your email for updates.');
    }
}
