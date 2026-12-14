import {Link} from "expo-router";
import {Text} from "react-native";
import {styled} from "nativewind";
import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView)

export default function App() {
    return (
        <SafeAreaView className="flex-1 bg-background p-5" >
            <Text className="text-xl font-bold text-success">
                Welcome to Nativewind!
            </Text>
            <Link
                href="/(auth)/sign-in"
                className="bg-primary text-white px-2 py-1 rounded-lg mt-4"
            >
                Log in
            </Link>
            <Link href="/(auth)/sign-up" className="bg-primary text-white px-2 py-1 rounded-lg mt-4">Sign up</Link>
            <Link href="/src/app/subscriptions/spotify">Spotify Subscription</Link>
            <Link href={{
                pathname: "/subscriptions/[id]",
                params: {id: "claude"}
            }}>Claude Max Subscription</Link>
        </SafeAreaView>
    );
}
