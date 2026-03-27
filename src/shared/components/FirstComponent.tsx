import { View, Text } from "react-native";

interface IFirstComponent{
    order:number;
}

export const FirstComponent = (props:IFirstComponent) => {
    return(
        <View>
            <Text>FirstComponent {props.order}</Text>
        </View>
    );
}