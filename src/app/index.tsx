import { useAccelerometer } from "@/hooks/use-acclerometer";
import { StyleSheet, Text, View } from "react-native";
// import {Accelerometer} from 'expo-sensors'

//isAvailable
//Subscribe to updates
const index = () => {
  const { available, x, y, z } = useAccelerometer();

  console.log(available, x, y, z);
  return (
    <View>
      <Text>index</Text>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({});
