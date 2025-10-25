import {ICar} from "@/models/ICar";


export const getAllCars = async (): Promise<ICar[]> => {
    const response = await fetch('http://owu.linkpc.net/carsAPI/v1/cars')
    return response.json()
}


export const addCar = async (car: ICar): Promise<ICar> => {
    // POST запит на API
    const response = await fetch('http://owu.linkpc.net/carsAPI/v1/cars', {
        method: 'POST',
        //- кажемо серверу: "шлю JSON"
        headers: {
            'Content-Type': 'application/json',
        },
        //перетворюємо об'єкт у JSON-текст
        body: JSON.stringify(car)
    });
    // Перевіряємо чи запит успішний
    if (!response.ok) {
        throw new Error(`Failed to add car: ${response.status}`);
    }
    // Повертаємо створене авто (API зазвичай повертає створений об'єкт)
    return response.json();
}



