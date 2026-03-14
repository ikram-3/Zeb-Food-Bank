<?php

namespace App\Mail;

use App\Models\Product;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class MarketingCampaignMail extends Mailable
{
    use Queueable, SerializesModels;

    public $subjectLine;
    public $bodyContent;
    public $recipientName;
    public $featuredProducts;

    public function __construct($subjectLine, $bodyContent, $recipientName = null)
    {
        $this->subjectLine = $subjectLine;
        $this->bodyContent = $bodyContent;
        $this->recipientName = $recipientName;
        $this->featuredProducts = Product::query()
            ->where('is_active', true)
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->limit(2)
            ->get()
            ->map(function (Product $product) {
                return [
                    'name' => $product->name,
                    'price' => 'Rs. '.number_format((float) $product->price, 0),
                    'image' => $product->image_url ?: url('/images/logo.png'),
                ];
            })
            ->values()
            ->all();
    }

    public function build()
    {
        return $this->subject($this->subjectLine)
            ->view('emails.campaigns.marketing')
            ->text('emails.campaigns.marketing-text');
    }
}
