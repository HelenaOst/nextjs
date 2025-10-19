'use server'

import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";

export const addCar = async (formData: FormData) => {
    // Отримуємо дані з форми
    const brand = formData.get('brand') as string;
    const price = Number(formData.get('price'));
    const year = Number(formData.get('year'));

    // Валідація
    if (!brand || !price || !year) {
        throw new Error('All fields are required');
    }

    try {
        const carData = {
            brand,
            price,
            year
        };

        console.log('Sending data:', carData); // Для дебагу

        // POST запит на API
        const response = await fetch('http://owu.linkpc.net/carsAPI/v1/cars', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(carData)
        });

        // Читаємо відповідь до перевірки статусу
        const responseText = await response.text();
        console.log('Response status:', response.status);
        console.log('Response body:', responseText);

        if (!response.ok) {
            throw new Error(`Failed to create car: ${response.status} - ${responseText}`);
        }

        // Оновлюємо кеш сторінки зі списком машин
        revalidatePath('/see');

    } catch (error) {
        console.error('Error creating car:', error);
        throw new Error(error instanceof Error ? error.message : 'Failed to create car');
    }

    // redirect викликаємо ПОЗА try-catch, бо він викидає спеціальну помилку
    redirect('/see');
}