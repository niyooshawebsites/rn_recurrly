import {Link} from "expo-router";
import {Text, View} from "react-native";

export default function App() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-success">
                Welcome to Nativewind!
            </Text>
            <Link
                href="/(auth)/sign-in"
                className="bg-primary text-white px-2 py-1 rounded-lg"
            >
                Log in
            </Link>
            <Link href="/(auth)/sign-up" className="bg-primary text-white px-2 py-1 rounded-lg">Sign up</Link>
            <Link href="/subscriptions/spotify">Spotify Subscription</Link>
            <Link href={{
                pathname: "/subscriptions/[id]",
                params: {id: "claude"}
            }}>Claude Max Subscription</Link>
        </View>
    );
}
