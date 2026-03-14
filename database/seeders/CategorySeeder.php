<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class CategorySeeder extends Seeder
{
    public function run()
    {
        $categories = [
            [
                'name' => 'Burgers',
                'description' => 'Hand-crafted beef, chicken and vegetarian burgers with our signature sauce.',
                'image_path' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCn5OblXV-jD6YUqW_m2CGkSg1KtLFPb3nK-mxAsP_S3hzx-saiC-0lAJeJwlo_yBKQRzwZZUsG2KYPqrWzaA0T8XyqB8pQRcEthbcz3fQ4-rW9zGOrlfzr3xSnIZXw91tlDfQSnf062UVrXrYPFeAgT43F38q9uvEvddrfLqTgjWFSgodzgf4-ro9gZvMTd-KapbTO90GEvhWccPxIufSagHxZz0BG4p4FN8ZJWL2YbiJcozJkAS8p9mTDYDAT7_F7u41Z-dDXQy0',
                'sort_order' => 1,
            ],
            [
                'name' => 'Zingers',
                'description' => 'Spicy crispy chicken burgers built for signature Zeb flavor.',
                'image_path' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwiKpSamuc5I_a-ymnPpFLqDlkVtga5DDsIC5nspldPShE91qxObbjCRIhs3YoMhMO24p5QqZf79W1_BJmKhQqoZ7IJdpYWrP04Ln9I9QoM5tZSzLjGcGxvly9nobJELTHjCAZGaswBQ101cqDRbpJSMSqrS8dzRzUSKwdYiuvJLzFhhRbOFRoUpQT4fikEwh-p0Usocuf_TtFuMt7mbFNf-BxM-2ni65xMicBiuK5Oeugg6MRG0PNrVcYCReQP_xAp0EBtIxUBS0',
                'sort_order' => 2,
            ],
            [
                'name' => 'Wings',
                'description' => 'Crispy wings with a variety of house-made sauces from mild to atomic.',
                'image_path' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnGtVs2CV1arMLO_1W3aKVn71sEnFxdL_Kx7uY7-7_Q4Uj_IrfW-L8UR8GGJmaE6nQC2HetQ6iL3Wmi-U3VRNjSJUxcj25tQ8SdXCqPHliSkYrpMqklnh8w6USSJopgIsCCE1S8EAiK31rYUrubixl4YeMsEoJ1uoEYdeZk03wJ1bYlqaQfKKF_781Gl3UDlUeA8eYTinrl5KeYg5jbVezfCdzgN8SGOnsyFIB2YRrI0BYCi4jbY_bNcghm_ujR7gCthEDlPO7AnQ',
                'sort_order' => 3,
            ],
            [
                'name' => 'Deals',
                'description' => 'Shareable combos, bundles, and meal deals for families and groups.',
                'image_path' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoPqtreLNwS5f544_h9aHE6iaK8zhrUgz-NVXlnGKzp8f3mQmaeHi-I3Ul2w8pFLZFhl5IDf9nAvpunii5-CdstGq0955NvLOn1rE59Ke9x6wv6rAXaLK4fPqtgNf-NBrUblMzDBPUQ4n61EwbF4iiucN9bzpFtdj09PblJ2HJ1J_IErP4mIvHuO_vhoNZWgMbId0dRdBHmM9NhcLbXR_G_O_8YSJzGGUvkl8GJlhLxOP6gJRHZbnqzYBetELqc8j1LUOxoegKH5c',
                'sort_order' => 4,
            ],
            [
                'name' => 'Traditional',
                'description' => 'Homestyle dishes and freshly prepared staples inspired by local taste.',
                'image_path' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnA5pBCz4TPBsGXbV_GynESzFqRvODUQwX8FRV6Pf3EYXn9Eo0Zv_2kWvUvOlUJ4DstA8r0TUT5i9dlY0mkVDINCQixtVkm2Ef0X3usips_uBMSZV3Hyt-ygu2KcUUOU8Ai_SZuS9uxFMsR8Uz_S7mi4RpslOqZYibqU3ZXemuAUol3n8lL9yNA7I9n-TOPa2EPCq8K3qM4fWvF-ZOHbkE6VmtQH3DP_J2RAbGLg_EBWgL4ZFwQT3-jNhvXFj2vG1GN6h7diqtlro',
                'sort_order' => 5,
            ],
            [
                'name' => 'Drinks',
                'description' => 'Refreshing juices, sodas, smoothies, and chilled beverages.',
                'image_path' => 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqGp1wADa0huMz5nfVT7UjcURNmS4S2ixLfeFxxZzLbi3ve6p9D10E7qvPHMNHPp7WqWclVKbfDJvb8q1wHlsH6OEKsPqYI2kL8FsQA72GhRcSE0MANvbpJypqs4CM56LW9kkUvu28Ga8KAXvNMDz9VLYeF7uJQaPG6cM8aumYUT6gt-0poNjJ5ZtPQ4N1Bvr5h1QGAaTyiAudatI2NkEpaH1tcEQ65T9wdxgWjACxroOIJhDfS3csABUp_H1dgvRaDzSz3ac-pNU',
                'sort_order' => 6,
            ],
            [
                'name' => 'Desserts',
                'description' => 'Sweet finishes, chilled treats, and rich dessert favorites.',
                'image_path' => 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1200&q=80',
                'sort_order' => 7,
            ],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['slug' => Str::slug($category['name'])],
                [
                    'name' => $category['name'],
                    'description' => $category['description'],
                    'image_path' => $category['image_path'],
                    'is_active' => true,
                    'sort_order' => $category['sort_order'],
                ]
            );
        }
    }
}
