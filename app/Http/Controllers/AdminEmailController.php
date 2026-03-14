<?php

namespace App\Http\Controllers;

use App\Mail\MarketingCampaignMail;
use App\Models\EmailCampaign;
use App\Models\NewsletterSubscriber;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class AdminEmailController extends Controller
{
    public function create()
    {
        return Inertia::render('Admin/Emails', [
            'stats' => [
                'users' => User::count(),
                'subscribers' => NewsletterSubscriber::where('is_active', true)->count(),
                'admins' => User::where('is_admin', true)->count(),
            ],
            'campaigns' => EmailCampaign::with('sender')->latest()->take(10)->get()->map(function ($campaign) {
                return [
                    'id' => $campaign->id,
                    'subject' => $campaign->subject,
                    'audience' => $campaign->audience,
                    'sent_count' => $campaign->sent_count,
                    'sent_at' => optional($campaign->sent_at ?: $campaign->created_at)->format('M d, Y h:i A'),
                    'sender' => optional($campaign->sender)->name ?: 'System',
                ];
            }),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'audience' => 'required|in:newsletter,users,admins,all',
            'subject' => 'required|string|max:255',
            'body' => 'required|string|max:10000',
        ]);

        $recipients = $this->resolveRecipients($validated['audience']);

        if ($recipients->isEmpty()) {
            return back()->with('error', 'No recipients were found for the selected audience.');
        }

        $campaign = EmailCampaign::create([
            'sent_by_user_id' => optional($request->user())->id,
            'audience' => $validated['audience'],
            'subject' => $validated['subject'],
            'body' => $validated['body'],
            'sent_count' => 0,
            'sent_at' => now(),
        ]);

        $sentCount = 0;

        foreach ($recipients as $recipient) {
            try {
                Mail::to($recipient['email'])->send(new MarketingCampaignMail(
                    $validated['subject'],
                    $validated['body'],
                    $recipient['name']
                ));
                $sentCount++;
            } catch (\Throwable $exception) {
                report($exception);
            }
        }

        $campaign->update([
            'sent_count' => $sentCount,
        ]);

        return redirect()->route('admin.emails')->with('success', 'Email campaign sent to '.$sentCount.' recipients.');
    }

    protected function resolveRecipients($audience)
    {
        $users = User::query()->select('name', 'email');
        $subscribers = NewsletterSubscriber::query()->where('is_active', true)->select('name', 'email');

        switch ($audience) {
            case 'newsletter':
                return $this->uniqueRecipients($subscribers->get());
            case 'users':
                return $this->uniqueRecipients($users->get());
            case 'admins':
                return $this->uniqueRecipients($users->where('is_admin', true)->get());
            case 'all':
            default:
                return $this->uniqueRecipients($users->get()->concat($subscribers->get()));
        }
    }

    protected function uniqueRecipients(Collection $recipients)
    {
        return $recipients
            ->filter(function ($recipient) {
                return ! empty($recipient->email);
            })
            ->map(function ($recipient) {
                return [
                    'name' => $recipient->name,
                    'email' => $recipient->email,
                ];
            })
            ->unique('email')
            ->values();
    }
}
