import { ButtonCustom } from "../../components/Button";
import DisplayCouter from "../../components/DisplayCouter";

export function FeaturePage() {

    function handleClick() {
        console.log('Nam');
    }

    return (
        <div>
            <ButtonCustom 
                btnName="Click me!" 
                className="uppercase" 
            />
            <DisplayCouter />
        </div>
    )
}