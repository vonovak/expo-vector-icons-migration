import Ionicons from "@react-native-vector-icons/ionicons";
import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { Platform, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

export default function HomeScreen() {
  const [renderedIconUri, setRenderedIconUri] = useState<string | null>(null);

  useEffect(() => {
    if (Platform.OS === "web") return;
    let cancelled = false;
    (async () => {
      const result = await Ionicons.getImageSource("rocket", 48, "#F59E0B");
      if (!cancelled && result) setRenderedIconUri(result.uri);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Vector Icons Demo
          </ThemedText>
          <ThemedText type="code">@react-native-vector-icons/ionicons</ThemedText>
        </ThemedView>

        <ThemedView style={styles.iconRow}>
          <ThemedView style={styles.iconColumn}>
            <Ionicons name="rocket" size={48} color="#F59E0B" />
            <ThemedText type="small">{"<Ionicons />"}</ThemedText>
          </ThemedView>
          <ThemedView style={styles.iconColumn}>
            {renderedIconUri ? (
              <Image
                source={{ uri: renderedIconUri }}
                style={styles.renderedIcon}
              />
            ) : (
              <ThemedView style={styles.renderedIcon} />
            )}
            <ThemedText type="small">getImageSource</ThemedText>
          </ThemedView>
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.five,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  header: {
    alignItems: "center",
    gap: Spacing.two,
  },
  title: {
    textAlign: "center",
  },
  iconRow: {
    flexDirection: "row",
    gap: Spacing.four,
    alignItems: "flex-end",
  },
  iconColumn: {
    alignItems: "center",
    gap: Spacing.two,
  },
  renderedIcon: {
    width: 48,
    height: 48,
  },
});
