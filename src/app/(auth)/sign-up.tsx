import { Link } from "expo-router";
import { Text, View } from "react-native";

const SignUp = () => {
  return (
    <View>
      <Link href="/(auth)/sign-in">
        <Text>Login</Text>
      </Link>
        <Link href="/">
            <Text>Home</Text>
        </Link>
    </View>
  );
};

export default SignUp;
