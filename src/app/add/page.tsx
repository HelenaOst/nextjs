'use client'

import { useForm } from "react-hook-form";
import { ICarCreate } from "@/models/ICar";
import { joiResolver } from "@hookform/resolvers/joi";
import { carValidators } from "@/lib/validations/car.validator";
import { addCar } from "@/services/api.service";
import { useRouter } from "next/navigation";

const FormPage = () => {
    const {
        handleSubmit,
        register,
        reset,
        formState: { errors, isValid },
    } = useForm<ICarCreate>({
        mode: "all",
        resolver: joiResolver(carValidators),
    });

    const router = useRouter();

    const createCar = async (data: ICarCreate) => {
        try {
            await addCar(data);
            reset(); // очистити форму після успішного сабміту
            router.push("/see"); // редірект
        } catch (error) {
            console.error("Помилка при створенні авто:", error);
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>Додати авто</h2>
            <form onSubmit={handleSubmit(createCar)} className="flex flex-col gap-4">
                <label>
                    <input type="text" placeholder="brand" {...register("brand")} />
                    <div style={{ color: "red" }}>{errors.brand?.message}</div>
                </label>
                <label>
                    <input type="number" placeholder="year" {...register("year")} />
                    <div style={{ color: "red" }}>{errors.year?.message}</div>
                </label>
                <label>
                    <input type="number" placeholder="price" {...register("price")} />
                    <div style={{ color: "red" }}>{errors.price?.message}</div>
                </label>
                <button type="submit" disabled={!isValid}>
                    POST
                </button>
            </form>
        </div>
    );
};

export default FormPage;
