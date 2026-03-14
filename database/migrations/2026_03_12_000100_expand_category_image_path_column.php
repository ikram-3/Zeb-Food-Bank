<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

class ExpandCategoryImagePathColumn extends Migration
{
    public function up()
    {
        DB::statement('ALTER TABLE categories MODIFY image_path TEXT NULL');
    }

    public function down()
    {
        DB::statement('ALTER TABLE categories MODIFY image_path VARCHAR(255) NULL');
    }
}
