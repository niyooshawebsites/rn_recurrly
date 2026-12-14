import { Link } from "expo-router";
import { Text, View } from "react-native";

const SignIn = () => {
  return (
    <View>
      <Text>SignIn</Text>
      <Link href="/(auth)/sign-up">
        <Text>Create Account</Text>
      </Link>
        <Link href="/">
            <Text>Home</Text>
        </Link>
    </View>
  );
};

export default SignIn;
