import { StyleSheet } from "react-native";
import { colors } from "../../../theme/colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    marginRight: 10,
  },
  title: {
    color: colors.secondary,
    fontSize: 20,
    fontWeight: 'bold',
  },
  desc: {
    color: colors.text,
    fontSize: 14,
    marginTop: 8,
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
});
