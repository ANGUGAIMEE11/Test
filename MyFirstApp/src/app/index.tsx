import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  const greet = (name: string) => {
    return `Hi ${name}!`;
  };
  
  const classmates = ["Rose", "Paul", "Peter", "John", "Mary"];
  console.log(classmates.map(name => greet(name)));

  return (
    <View style={styles.container}>
      <Text>Hello.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});