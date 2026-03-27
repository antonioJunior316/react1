import { SafeAreaView } from "react-native-safe-area-context"
import { FirstComponent } from "../shared/components/FirstComponent";

export default function Index(){
    return(
       <SafeAreaView>
          <FirstComponent order={12}/>
          <FirstComponent order={23}/>
          <FirstComponent order={2}/>
          <FirstComponent order={2222}/>
          <FirstComponent order={34}/>
       </SafeAreaView>
    );
}
