import {ICar} from "@/models/ICar";
import {FC} from "react";

type CarType = {
    car: ICar
}


export const CarComponent:FC<CarType> = ({car}) => {
    return (
        <div>
            <h3>🚗 {car.id}. {car.brand}</h3>
            <p>Year: {car.year}</p>
            <p>Price: ${car.price}</p>
            <hr/>
        </div>
    );
};