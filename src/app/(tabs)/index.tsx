import {Link} from "expo-router";
import {Text} from "react-native";
import {styled} from "nativewind";
import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView)

export default function App() {
    return (
        <SafeAreaView className="flex-1 bg-background p-5" >
            <Text className="text-5xl font-sans-extrabold text-primary">Home</Text>
            <Link href="/onboarding" className="bg-primary text-white px-2 py-1 rounded-lg mt-4 font-sans-bold">Onboarding</Link>
            <Link href="/(auth)/sign-in" className="bg-primary text-white px-2 py-1 rounded-lg mt-4 font-sans-bold">Log in</Link>
            <Link href="/(auth)/sign-up" className="bg-primary text-white px-2 py-1 rounded-lg mt-4 font-sans-bold">Sign up</Link>
        </SafeAreaView>
    );
}
