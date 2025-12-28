import { HeaderShownContext } from "@react-navigation/elements";
import { Stack } from "expo-router";

const NotesLayout = () => {
  return <Stack screenOptions={{ headerShown: false }} />;
};

export default NotesLayout;
