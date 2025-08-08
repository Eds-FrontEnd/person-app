import { StyleSheet } from "react-native";
import { colors } from "../../../theme/colors";

export const styles = StyleSheet.create({
  button: {
    minWidth: 200,
    backgroundColor: colors.transparent,
    borderColor: colors.primary,
    borderWidth: 2,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginVertical: 6,
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 10,
  },
});
