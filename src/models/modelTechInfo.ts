import { MaterialCommunityIcons } from "@expo/vector-icons";

export interface ITechsExperience {
    name: string;
    description: string;
    icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
    rating: number;
};