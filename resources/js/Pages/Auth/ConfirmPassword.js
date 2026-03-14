import React from 'react';
import Button from '@/Components/Button';
import Guest from '@/Layouts/Guest';
import Input from '@/Components/Input';
import Label from '@/Components/Label';
import ValidationErrors from '@/Components/ValidationErrors';
import { Head, useForm } from '@inertiajs/inertia-react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({ password: '' });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <Guest>
            <Head title="Confirm Password" />
            <div className="mb-4 text-sm text-gray-600">Please confirm your password before continuing.</div>
            <ValidationErrors errors={errors} />
            <form onSubmit={submit}>
                <div>
                    <Label htmlFor="password" value="Password" />
                    <Input id="password" type="password" name="password" value={data.password} className="mt-1 block w-full" onChange={(e) => setData('password', e.target.value)} required autoFocus />
                </div>
                <div className="flex justify-end mt-4">
                    <Button disabled={processing}>Confirm</Button>
                </div>
            </form>
        </Guest>
    );
}
