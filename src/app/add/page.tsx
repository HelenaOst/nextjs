import Form from "next/form";
import {addCar} from "@/services/server-actions/severActions";

const FormPage = () => {
    return (
        <div>
            <Form action={addCar}>
                <input type="text" name={'brand'} placeholder={'brand'} />
                <input type="number" name={'price'} placeholder={'price'} />
                <input type="number" name={'year'} placeholder={'year'} />
                <button>Add a car</button>
            </Form>
        </div>
    )
}

export default FormPage;