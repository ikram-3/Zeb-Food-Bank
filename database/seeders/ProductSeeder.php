<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $products = [
            [
                'name' => 'Classic Beef Burger',
                'category' => 'Burgers',
                'description' => 'Juicy beef patty with cheddar cheese, lettuce, and Zeb signature sauce.',
                'price' => 450,
                'stock' => 80,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBURS3de01a0vqj7k2ZWvx1Hdon4f3enHJIfw0y5NKTTVHBUm7AD392ZxMZR-2DKLyqRy5JXhdpzN-u28PJQiWwJCL3pg0SaWfKzb1qZbtLrz9rBCpYNHN4Si7cWEtNhGbR-8XBms0AR-emW9JsogyaDxMUPuHqKzJj3nPBD7q6L-7AjlBc2_F-u3JvNpHy7fwlSrS6l8TeGE5VxrfyZmr-s5ei7Bm5squVDmUfN00Fp4iWDeirRuVKUBYbbyYBJRVS1nq1hbgqWAM',
                'badge_text' => 'Bestseller',
                'badge_tone' => 'primary',
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'name' => 'Double Cheese BBQ',
                'category' => 'Burgers',
                'description' => 'Premium beef burger with double cheese and smoky BBQ finish.',
                'price' => 620,
                'stock' => 60,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaF1_qKtzGud1WAfzbrts_2cSKblOLdaJLjq8hEK85LivFhjJiJFDlT01__1588DnSwk2gj9lBxQnzsn9MSWmUjCcFwAds8HO3xo-QIXLtv_ATI8r9C2FDsNN2nGIMZgB8LBwjVijcmfVZeXxTrgPu4_5FIdZxAwP_8aS0ZYSF5jy3gx9F-yO4FTeoPNzXVVVowKlKyxm2WqoePQJZrAi0wI_KNgzhDqUQqMDdZVoiP3k8ubX_0KftUxmR8LhRVV5n_fc61YDwcSw',
                'is_featured' => true,
                'sort_order' => 2,
            ],
            [
                'name' => 'Grilled Chicken Club',
                'category' => 'Burgers',
                'description' => 'Tender grilled chicken breast with avocado, tomatoes, and aioli.',
                'price' => 520,
                'stock' => 55,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZI7h0UjOredELTchExW6ALKfDYUlkFM9x1nBXVL1ya6_lTQHoEgWLMB8KlzFgb-D1XyK_WWdIViMbW9o9kTRuV5-FTKCgGXWykmwvNp0dTCYJhpZXbfI8ZDClLH785Ij9YhnblT2oZwv1v4ZGh23PFcwUFOijJJ8LjVyL2crM7lNSo1a7bGKB4xmAtozoDmL1czy0OKLx09NXX6EEHia-cku4xQoEqIQ7no72sSHcoCohFM3biRJ4mHbEF24paHXBuYlNTMzsb7U',
                'badge_text' => 'New',
                'badge_tone' => 'success',
                'is_featured' => true,
                'sort_order' => 3,
            ],
            [
                'name' => 'Spicy Zinger Burger',
                'category' => 'Zingers',
                'description' => 'Crispy spicy chicken fillet with lettuce and creamy mayo.',
                'price' => 499,
                'stock' => 90,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwiKpSamuc5I_a-ymnPpFLqDlkVtga5DDsIC5nspldPShE91qxObbjCRIhs3YoMhMO24p5QqZf79W1_BJmKhQqoZ7IJdpYWrP04Ln9I9QoM5tZSzLjGcGxvly9nobJELTHjCAZGaswBQ101cqDRbpJSMSqrS8dzRzUSKwdYiuvJLzFhhRbOFRoUpQT4fikEwh-p0Usocuf_TtFuMt7mbFNf-BxM-2ni65xMicBiuK5Oeugg6MRG0PNrVcYCReQP_xAp0EBtIxUBS0',
                'badge_text' => 'Hot',
                'badge_tone' => 'danger',
                'is_featured' => true,
                'sort_order' => 4,
            ],
            [
                'name' => 'Zeb Special Zinger',
                'category' => 'Zingers',
                'description' => 'Loaded zinger with extra crispy chicken and house sauce.',
                'price' => 550,
                'stock' => 70,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5hFM5xWmReyTM8o6dMG4jejmq5GAVvweTvwoxXQMqhe9arJw2r_nhLco-SarI5f4BA2uJuwqYyjmImkGWAt6xVdJJIXqXrFsy4uw6z1gWakcpmt3F520ADMso8o0os1Uq01Vh6MbhClXgVUFPrI9tzvIU_w0jifJkhDj4k01NlJq0EZjQx2kVwMuQv9qBlbhRhEfUBg6unzvfObBhzhZkKXaUepMHcMQbycrKCSH-Z_lV4GZWTi78-jF_pgsawyDhnpkGoj1OXfE',
                'sort_order' => 5,
            ],
            [
                'name' => 'Hot Wings (6pcs)',
                'category' => 'Wings',
                'description' => 'Crunchy breaded wings tossed in signature buffalo seasoning.',
                'price' => 420,
                'stock' => 100,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBz38mUnIw58E6tJBroEq4oNX96uEm2SB2Z3jWlcg-ylSFYfvVk1ygW7LWaOjXTeayEh939Ktdamm-6KWmsRV-kdu4bnvnXTdCMJmHYu5hG3YCn0O_8wpO0raZdgJsLXl0Nd_wFGu1L48o5CVPJu5cG5RNLVOK1liwHBlzeMEZVDssNcdCv3dhct8SXsYKS-i6VQxZvFuqGJQN4EG9lJDDnI_IhQeTRnz918CD0JEZQOFUQ_T6arYIgfA2oNjeSjWTD0n6RCnAei94',
                'badge_text' => 'Hot',
                'badge_tone' => 'danger',
                'is_featured' => true,
                'sort_order' => 6,
            ],
            [
                'name' => 'Hot Wings (12pcs)',
                'category' => 'Wings',
                'description' => 'Large bucket of spicy wings with dipping sauce.',
                'price' => 780,
                'stock' => 50,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpJzZpaP5f9o90l5arAOlF4DquNxRi5yWQtm8wyViznFQvIr0NDNx1-0BEFBWgTCXm4Lo0TPhSDpx6dTG2xuFo_RwrkmvQ0ZmFB0JEskkZsEK5rhjyu6KXpC7tAwzFPdR5esZAR9_IUhvvAbmfcCTfKXoey8HHnfHBOzs_Cxg6hGFYmpHDUIiDz_LN82regau4nHLrNOC6Rs3kdHB1FPKwQL8RsH_HlFCT3vEnZ5AQnplM9oygXm9otxC6kBgQG2uq86Tx4zFgLEo',
                'sort_order' => 7,
            ],
            [
                'name' => 'Spicy Wings Bucket',
                'category' => 'Wings',
                'description' => 'Party bucket of crispy wings for sharing.',
                'price' => 1100,
                'stock' => 35,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCg6_axH8VjEtn1FXVaEtSKoXanKSG7odb1aGk8xJ5WM3TmbDSZpxl_z_vyINV3jnG8FifZFuXWo_aNcf6cWvrlS1uG1dXg3OjxeANYqvisQPdSbNKUgE9meO1PIyFkafxjnV7yF_yRd1PdIdt_Se9Rvu9yi-Wphz4qEcvdUqNzuaFQwrHZU5m-oERbwPAKSDL7PKIwcnVTo8qZbS0pf0x_DnSWWAZR4l2CmAGxoEUQB6wL_XXdLQePTP4QUaUrZlOWg-C6YSNvgSg',
                'sort_order' => 8,
            ],
            [
                'name' => 'Family Feast Deal',
                'category' => 'Deals',
                'description' => 'Mixed burgers, wings, fries, and drinks for the whole family.',
                'price' => 2499,
                'stock' => 20,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoPqtreLNwS5f544_h9aHE6iaK8zhrUgz-NVXlnGKzp8f3mQmaeHi-I3Ul2w8pFLZFhl5IDf9nAvpunii5-CdstGq0955NvLOn1rE59Ke9x6wv6rAXaLK4fPqtgNf-NBrUblMzDBPUQ4n61EwbF4iiucN9bzpFtdj09PblJ2HJ1J_IErP4mIvHuO_vhoNZWgMbId0dRdBHmM9NhcLbXR_G_O_8YSJzGGUvkl8GJlhLxOP6gJRHZbnqzYBetELqc8j1LUOxoegKH5c',
                'badge_text' => 'Deal',
                'badge_tone' => 'primary',
                'sort_order' => 9,
            ],
            [
                'name' => 'Friends Combo',
                'category' => 'Deals',
                'description' => 'A sharing combo with two burgers, fries, wings, and drinks.',
                'price' => 1799,
                'stock' => 25,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4ibV48t-LpPlhbvWTUKYUUbqGsAOfZSrvl9s1R_XmCy91pi6EQj_RCMcfjtzYQQOGWJpDpv6yCP80g-Ul7eKTSAPBz1R4bJ23HQmOckVTVMNBWzJ17_zm6G18dgyDEAh0ZPVDUoq8PO0qt5qnyVj3kCw3awl3veMrQPUX6zqNT9_rrElrHqhJEmX2WAy4AkYglBMm8g_OsrjocP900245q2jknviWeiW1bA4wyZA14UEX1zwJHhkpnqht8eSqNrHUB5eFF5rExAE',
                'sort_order' => 10,
            ],
            [
                'name' => 'Daal Mash',
                'category' => 'Traditional',
                'description' => 'Traditional lentil dish with aromatic spices.',
                'price' => 180,
                'stock' => 90,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnA5pBCz4TPBsGXbV_GynESzFqRvODUQwX8FRV6Pf3EYXn9Eo0Zv_2kWvUvOlUJ4DstA8r0TUT5i9dlY0mkVDINCQixtVkm2Ef0X3usips_uBMSZV3Hyt-ygu2KcUUOU8Ai_SZuS9uxFMsR8Uz_S7mi4RpslOqZYibqU3ZXemuAUol3n8lL9yNA7I9n-TOPa2EPCq8K3qM4fWvF-ZOHbkE6VmtQH3DP_J2RAbGLg_EBWgL4ZFwQT3-jNhvXFj2vG1GN6h7diqtlro',
                'sort_order' => 11,
            ],
            [
                'name' => 'Chicken Biryani',
                'category' => 'Traditional',
                'description' => 'Fragrant rice layered with spicy chicken and herbs.',
                'price' => 320,
                'stock' => 70,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAd7a2n_l3qh6bunhNBqjH_a1izP9Iy2m3c8WYtEdKRTEqP9JAxv86nuahgVEj8W0DnJbDnuuH-VoRv00eeUeMz5p0tm_7bAQ6W8D0HMWD7g2k3MB5Cs0PnRm8agFwMsE9rsk7Nkut0wpNZtyq11GhNa2tN9D8HQU6HA0_JLoo6h0R53aRz_uLxVMC_-FU53aMuIuZwzDgWJ2F8etv1GDNad8ouzr-qI9-FfbiDyBXKTlqlVQeVKGl8-emgYLtJaVeQZ91_x38qPZ4',
                'sort_order' => 12,
            ],
            [
                'name' => 'Fresh Salad',
                'category' => 'Traditional',
                'description' => 'Seasonal organic vegetables with light seasoning.',
                'price' => 120,
                'stock' => 100,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsErG8kLmt736KWHpo1wPJrrd73uyAGK-YcBIF9lSbcdXcWzqdWbW0oh4IoXZvQnP7oYYdGGhoIa6_URGEc-C5Uw99w6hLvh9UM0wPo-0RtTISSpAZCPAwu5-VCR1gqoKldBpowQMBi5dkfJqKJnXmmMeQTFgnKvNCNxwa4IET3q8xA8FB1Ou10615tZ2UE-4ob-VgzfAASiFVMZh_GPAf769Ax8mJbMWM8kpgA856bPVaaTXo27wfGGKPnN4qFewTgfl_PS3Iqu0',
                'sort_order' => 13,
            ],
            [
                'name' => 'Tandoori Roti',
                'category' => 'Traditional',
                'description' => 'Freshly baked bread from a clay oven.',
                'price' => 20,
                'stock' => 300,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuDU-jN0NO4kuj7ypeYoRrv3ecuY65YqSn8LDKCqPpwg_NXkkREPg8RAL_NO1bTJ9FIssJhx6Zk_4KgKZ2t677w8ZhmNCB9XI-Fug3xJKhaZCRLzU_vwZZVdUkpeVg1mw6rlv6zGT7ZTMx_VJHcHZE7S9uCofpoxDiQKZsaqP2gK83XSbENUm-YAQyK8CGbILLBViqAK3UVLVqLC_uc186Iv_RfX2xWpuALxWJj6nO5bFw6TPfJJu4LOZ0e-tL9YhFbZgctLMZCnQYA',
                'sort_order' => 14,
            ],
            [
                'name' => 'Refreshing Cola',
                'category' => 'Drinks',
                'description' => 'Chilled classic cola served cold for maximum refreshment.',
                'price' => 120,
                'stock' => 150,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyljsuS98D-hR0BUx_LoCxJyjDwMYyyHpzZ0UnD8bZ5iBHJJmeRvi9vSYZN382Lf3ZzmxRNRXhbKR9lAtNKQRC4Th0P8hYe4yatbpzTk9i-kIqXvx5iumtc177zrg9g0zL6L9uobifGCyKI3J3QdJM2xiEblJ1lXOonGYwHQm_8xMwZwf3qBP3yT5S-bpNnTC3ZYDoSEKsOXpFH6loAit91WyG5xdJcdnteFMVh1nH7zwKKSXyLpLMJ9N0E-9qLLf45M9SISq2QRI',
                'sort_order' => 15,
            ],
            [
                'name' => 'Berry Blast Smoothie',
                'category' => 'Drinks',
                'description' => 'Mixed berry smoothie blended fresh and served chilled.',
                'price' => 350,
                'stock' => 45,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaq-2KZGh0DBlX480rsrg2J5mnBTIRuuDO8dy03of3zGg6mCBsu8pi1EhVSRCizu69rcEzLKI5hXboWxYWEoNKq_0PdoW3_Bq-7uaP1gjbIk_FZ64zEwZiN3ESiOZFrGaX9bTozJBiW-sNzCiICakJ3MpCw6997-8v26IiI4pYKRG-ro3iVjFMt1T6Pwl4jQQqbTlFlyPYs_vuqqxy3nViLoFdPKM1SueK3zm8TmewxKXsMfwAQg5L9SVc0t8ycmOdP6TwIY_sfdI',
                'sort_order' => 16,
            ],
            [
                'name' => 'Mineral Water',
                'category' => 'Drinks',
                'description' => 'Chilled bottled water.',
                'price' => 60,
                'stock' => 200,
                'image_url' => 'https://images.unsplash.com/photo-1564419439260-74a3c6df0e10?auto=format&fit=crop&w=1200&q=80',
                'sort_order' => 17,
            ],
            [
                'name' => 'Zeb Cheese Fries',
                'category' => 'Desserts',
                'description' => 'Golden fries topped with melted cheddar and herbs.',
                'price' => 300,
                'stock' => 75,
                'image_url' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLTKXa417f8bnAUT00cV0xv7AwV8nplF9kAkHOSMz-KrE-xV_RelY36NRIXeXPZeG0I5CAZZhqtM_q5pKUNRfRqzr6qS_zDPJSM_9kGIy62OQZB0samdzg6a2SQYYxa4tHtIdLqJGIpMhkbm2dmkFt4WIlddgCrafC9VxOOlN70iW5qzY3kOY-aDjgcPR1bBsqixVGteUffN-JDY_j6iR_mqaDU3ElgS-YYWyzKFm9iDXZVcyNRtW3WR3ilBcdTNMc0aTQCBcko1w',
                'sort_order' => 18,
            ],
            [
                'name' => 'Vanilla Ice Cream',
                'category' => 'Desserts',
                'description' => 'Creamy vanilla scoop served chilled.',
                'price' => 160,
                'stock' => 40,
                'image_url' => 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80',
                'sort_order' => 19,
            ],
            [
                'name' => 'Chocolate Lava Cake',
                'category' => 'Desserts',
                'description' => 'Warm chocolate dessert with a soft molten center.',
                'price' => 290,
                'stock' => 35,
                'image_url' => 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80',
                'sort_order' => 20,
            ],
        ];

        foreach ($products as $product) {
            Product::updateOrCreate(
                ['slug' => Str::slug($product['name'])],
                [
                    'name' => $product['name'],
                    'category' => $product['category'],
                    'description' => $product['description'],
                    'price' => $product['price'],
                    'stock' => $product['stock'],
                    'image_url' => $product['image_url'],
                    'badge_text' => $product['badge_text'] ?? null,
                    'badge_tone' => $product['badge_tone'] ?? null,
                    'is_active' => true,
                    'is_featured' => $product['is_featured'] ?? false,
                    'sort_order' => $product['sort_order'],
                ]
            );
        }
    }
}
