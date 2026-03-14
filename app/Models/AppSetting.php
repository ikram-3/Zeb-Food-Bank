<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AppSetting extends Model
{
    use HasFactory;

    protected $fillable = [
        'store_name',
        'store_address',
        'contact_phone',
        'business_email',
        'service_hours',
        'delivery_zones',
        'cash_on_delivery_enabled',
        'online_payment_enabled',
        'online_payment_label',
        'online_payment_notes',
    ];

    protected $casts = [
        'delivery_zones' => 'array',
        'cash_on_delivery_enabled' => 'boolean',
        'online_payment_enabled' => 'boolean',
    ];
}
