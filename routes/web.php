<?php

use App\Http\Controllers\AdminEmailController;
use App\Http\Controllers\AdminSettingsController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\NewsletterController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PosController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ReportController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', [ProductController::class, 'home'])->name('home');

Route::get('/order-now', [ProductController::class, 'orderNow'])->name('order.now');

Route::get('/about-us', function () {
    return Inertia::render('AboutUs');
})->name('about.us');

Route::get('/visit-us', function () {
    return Inertia::render('VisitUs');
})->name('visit.us');

Route::get('/contact-us', function () {
    return Inertia::render('ContactUs');
})->name('contact.us');

Route::get('/support', function () {
    return Inertia::render('Support');
})->name('support');

Route::get('/menu', [ProductController::class, 'menuPage'])->name('menu.page');

Route::get('/privacy-policy', function () {
    return Inertia::render('PrivacyPolicy');
})->name('privacy.policy');

Route::get('/cart', function () {
    return Inertia::render('Pages/Cart');
})->name('cart');

Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');
Route::get('/order-success', [OrderController::class, 'success'])->name('orders.success');
Route::post('/newsletter/subscribe', [NewsletterController::class, 'store'])->name('newsletter.subscribe');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        if (auth()->user()->is_admin) {
            return redirect()->route('admin.dashboard');
        }

        return Inertia::render('User/Dashboard');
    })->name('dashboard');

    Route::prefix('admin')->name('admin.')->middleware('admin')->group(function () {
        Route::get('/dashboard', [ProductController::class, 'adminDashboard'])->name('dashboard');

        Route::get('/menu-management', [ProductController::class, 'adminMenuManagement'])->name('menu-management');
        Route::get('/categories', [CategoryController::class, 'index'])->name('categories');
        Route::get('/categories/create', [CategoryController::class, 'create'])->name('categories.create');
        Route::post('/categories', [CategoryController::class, 'store'])->name('categories.store');
        Route::get('/categories/{category}/edit', [CategoryController::class, 'edit'])->name('categories.edit');
        Route::put('/categories/{category}', [CategoryController::class, 'update'])->name('categories.update');
        Route::patch('/categories/{category}/toggle-active', [CategoryController::class, 'toggleActive'])->name('categories.toggle-active');
        Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])->name('categories.destroy');

        Route::get('/add-product', [ProductController::class, 'adminAddProduct'])->name('add-product');
        Route::post('/products', [ProductController::class, 'store'])->name('products.store');
        Route::get('/products/{product}/edit', [ProductController::class, 'adminEditProduct'])->name('products.edit');
        Route::put('/products/{product}', [ProductController::class, 'update'])->name('products.update');
        Route::patch('/products/{product}/toggle-active', [ProductController::class, 'toggleActive'])->name('products.toggle-active');
        Route::patch('/products/{product}/toggle-featured', [ProductController::class, 'toggleFeatured'])->name('products.toggle-featured');
        Route::delete('/products/{product}', [ProductController::class, 'destroy'])->name('products.destroy');

        Route::get('/order-management', [OrderController::class, 'index'])->name('order-management');
        Route::put('/orders/{order}', [OrderController::class, 'update'])->name('orders.update');

        Route::get('/reports', [ReportController::class, 'index'])->name('reports');
        Route::get('/reports/export', [ReportController::class, 'export'])->name('reports.export');

        Route::get('/emails', [AdminEmailController::class, 'create'])->name('emails');
        Route::post('/emails/campaigns', [AdminEmailController::class, 'store'])->name('emails.store');

        Route::get('/settings', [AdminSettingsController::class, 'show'])->name('settings');
        Route::post('/settings/profile', [AdminSettingsController::class, 'updateProfile'])->name('settings.profile');
        Route::post('/settings/business', [AdminSettingsController::class, 'updateBusiness'])->name('settings.business');
        Route::post('/settings/delivery', [AdminSettingsController::class, 'updateDelivery'])->name('settings.delivery');
        Route::post('/settings/payments', [AdminSettingsController::class, 'updatePayments'])->name('settings.payments');
    });

    Route::get('/pos', [PosController::class, 'index'])->middleware('admin')->name('pos.index');
    Route::post('/admin/pos/orders', [OrderController::class, 'storePos'])->middleware(['auth', 'verified', 'admin'])->name('admin.pos.store');
});

require __DIR__.'/auth.php';
