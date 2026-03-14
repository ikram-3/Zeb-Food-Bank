<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateAppSettingsTable extends Migration
{
    public function up()
    {
        Schema::create('app_settings', function (Blueprint $table) {
            $table->id();
            $table->string('store_name')->nullable();
            $table->text('store_address')->nullable();
            $table->string('contact_phone')->nullable();
            $table->string('business_email')->nullable();
            $table->string('service_hours')->nullable();
            $table->json('delivery_zones')->nullable();
            $table->boolean('cash_on_delivery_enabled')->default(true);
            $table->boolean('online_payment_enabled')->default(false);
            $table->string('online_payment_label')->nullable();
            $table->text('online_payment_notes')->nullable();
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('app_settings');
    }
}
