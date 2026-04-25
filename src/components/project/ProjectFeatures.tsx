import React, { memo, useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useLocalization } from "../../hooks/useLocalization";

interface FeatureIconConfig {
  library: "Ionicons" | "MaterialCommunityIcons" | "FontAwesome5";
  name: string;
  color: string;
  backgroundColor: string;
}

/**
 * Get icon for feature based on feature name
 */
const getFeatureIcon = (featureName: string): FeatureIconConfig => {
  const lowerName = featureName.toLowerCase();
  if (lowerName.includes("location") || lowerName.includes("special")) {
    return {
      library: "Ionicons",
      name: "location",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("parking")) {
    return {
      library: "Ionicons",
      name: "car",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("security")) {
    return {
      library: "MaterialCommunityIcons",
      name: "shield-check",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("garden") || lowerName.includes("green")) {
    return {
      library: "MaterialCommunityIcons",
      name: "tree",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("pool") || lowerName.includes("swimming")) {
    return {
      library: "MaterialCommunityIcons",
      name: "pool",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("gym") || lowerName.includes("fitness")) {
    return {
      library: "MaterialCommunityIcons",
      name: "dumbbell",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("kids") || lowerName.includes("playground")) {
    return {
      library: "MaterialCommunityIcons",
      name: "toy-brick",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("design") || lowerName.includes("modern")) {
    return {
      library: "MaterialCommunityIcons",
      name: "palette",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("luxury")) {
    return {
      library: "MaterialCommunityIcons",
      name: "crown",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("prime")) {
    return {
      library: "Ionicons",
      name: "star",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  } else if (lowerName.includes("central")) {
    return {
      library: "Ionicons",
      name: "location",
      color: "#6b7280",
      backgroundColor: "#e9efef",
    };
  }
  // Default icon
  return {
    library: "Ionicons",
    name: "checkmark-circle",
    color: "#6b7280",
    backgroundColor: "#e9efef",
  };
};

/**
 * Get i18n key for feature name (same keyword matching as getFeatureIcon)
 */
const getFeatureTranslationKey = (featureName: string): string => {
  const lowerName = featureName.toLowerCase();
  if (lowerName.includes("location") || lowerName.includes("special"))
    return "location";
  if (lowerName.includes("parking")) return "parking";
  if (lowerName.includes("security")) return "security";
  if (lowerName.includes("garden") || lowerName.includes("green"))
    return "garden";
  if (lowerName.includes("pool") || lowerName.includes("swimming"))
    return "pool";
  if (lowerName.includes("gym") || lowerName.includes("fitness")) return "gym";
  if (lowerName.includes("kids") || lowerName.includes("playground"))
    return "kids";
  if (lowerName.includes("design") || lowerName.includes("modern"))
    return "design";
  if (lowerName.includes("luxury")) return "luxury";
  if (lowerName.includes("prime")) return "prime";
  if (lowerName.includes("central")) return "central";
  return "default";
};

export interface ProjectFeaturesProps {
  features?: string[];
}

/**
 * Project features component
 */
const ProjectFeatures = memo<ProjectFeaturesProps>(({ features = [] }) => {
  const { t, isRTL } = useLocalization();

  // RTL-aware styles
  const rtlStyles = useMemo(
    () => ({
      sectionTitle: {
        textAlign: (isRTL ? "right" : "left") as "left" | "right",
      },
      featuresRow: {
        flexDirection: (isRTL ? "row-reverse" : "row") as "row" | "row-reverse",
      },
      featureItem: {
        flexDirection: (isRTL ? "row-reverse" : "row") as "row" | "row-reverse",
        marginRight: isRTL ? 0 : wp(4),
        marginLeft: isRTL ? wp(4) : 0,
      },
      featureIconBox: {
        marginRight: isRTL ? 0 : wp(2.5),
        marginLeft: isRTL ? wp(2.5) : 0,
      },
      featureText: {
        textAlign: (isRTL ? "right" : "left") as "left" | "right",
      },
    }),
    [isRTL],
  );

  const featureList = features ?? [];

  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, rtlStyles.sectionTitle]}>
        {t("projects.projectFeatures")}
      </Text>
      <View style={[styles.featuresRow, rtlStyles.featuresRow]}>
        {featureList.map((feature, index) => {
          const iconConfig = getFeatureIcon(feature);
          return (
            <View
              key={index}
              style={[styles.featureItem, rtlStyles.featureItem]}
            >
              <View style={[styles.featureIconBox, rtlStyles.featureIconBox]}>
                <View
                  style={[
                    styles.iconBackground,
                    { backgroundColor: iconConfig.backgroundColor },
                  ]}
                >
                  {iconConfig.library === "Ionicons" && (
                    <Ionicons
                      name={iconConfig.name as any}
                      size={wp(5)}
                      color={iconConfig.color}
                    />
                  )}
                  {iconConfig.library === "MaterialCommunityIcons" && (
                    <MaterialCommunityIcons
                      name={iconConfig.name as any}
                      size={wp(5)}
                      color={iconConfig.color}
                    />
                  )}
                  {iconConfig.library === "FontAwesome5" && (
                    <FontAwesome5
                      name={iconConfig.name as any}
                      size={wp(5)}
                      color={iconConfig.color}
                    />
                  )}
                </View>
              </View>
              <Text style={[styles.featureText, rtlStyles.featureText]}>
                {t(`projects.features.${getFeatureTranslationKey(feature)}`, {
                  defaultValue: feature,
                })}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
});

ProjectFeatures.displayName = "ProjectFeatures";

const styles = StyleSheet.create({
  section: {
    backgroundColor: "#fff",
    padding: wp(4),
    borderTopWidth: 1,
    borderTopColor: "#dcdcde",
  },
  sectionTitle: {
    fontSize: wp(4.5),
    fontWeight: "700",
    color: "#111827",
    marginBottom: hp(2),
  },
  featuresRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: wp(4),
    marginBottom: hp(1.5),
  },
  featureIconBox: {
    width: wp(10),
    height: wp(10),
    backgroundColor: "#fff",
    borderRadius: wp(2),
    borderWidth: 1.5,
    borderColor: "#e4e3e8",
    alignItems: "center",
    justifyContent: "center",
  },
  iconBackground: {
    padding: wp(0.7),
    borderRadius: wp(1.5),
    alignItems: "center",
    justifyContent: "center",
  },
  featureText: {
    fontSize: wp(3.8),
    color: "#374151",
    fontWeight: "400",
  },
});

export default ProjectFeatures;
