<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class EmailCampaign extends Model
{
    use HasFactory;

    protected $fillable = [
        'sent_by_user_id',
        'audience',
        'subject',
        'body',
        'sent_count',
        'sent_at',
    ];

    protected $casts = [
        'sent_count' => 'integer',
        'sent_at' => 'datetime',
    ];

    public function sender()
    {
        return $this->belongsTo(User::class, 'sent_by_user_id');
    }
}
