import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';

export const styles = StyleSheet.create({
  centeredContainer: {
    alignItems: 'center',
  },
  horizontalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: colors.secondary,
  },
  textContainer: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 3,
    textAlign: 'center', 
  },
  bio: {
    fontSize: 14,
    color: colors.text,
    textAlign: 'center', 
    marginBottom: 20,
  },
  textAlignLeft: {
    textAlign: 'left',
  },
});
