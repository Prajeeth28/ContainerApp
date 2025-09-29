import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from "react-native";
import { useState } from "react";
import { List, Checkbox } from "react-native-paper";

export default function DashboardScreen({ route }) {
  const { role } = route.params;
  const [searchText, setSearchText] = useState("");
  
  // Example container data
  const [containers, setContainers] = useState([
    { id: "C001", stages: { Start: false, Make: false, Process: false, Pack: false, End: false } },
    { id: "C002", stages: { Start: false, Make: false, Process: false, Pack: false, End: false } },
    { id: "C003", stages: { Start: false, Make: false, Process: false, Pack: false, End: false } },
  ]);

  // Handle stage toggle
  const toggleStage = (containerId, stage) => {
    setContainers(prev =>
      prev.map(c =>
        c.id === containerId
          ? { ...c, stages: { ...c.stages, [stage]: !c.stages[stage] } }
          : c
      )
    );
  };

  // Filter containers by search
  const filteredContainers = containers.filter(c => c.id.includes(searchText));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard ({role})</Text>
      
      <TextInput
        placeholder="Search Container ID"
        value={searchText}
        onChangeText={setSearchText}
        style={styles.searchInput}
      />

      <ScrollView style={{ width: "100%", marginTop: 10 }}>
        {filteredContainers.map(container => (
          <List.Accordion
            key={container.id}
            title={`Container: ${container.id}`}
            style={styles.accordion}
          >
            {Object.keys(container.stages).map(stage => (
              <View key={stage} style={styles.stageRow}>
                <Text>{stage}</Text>
                {(role === "Admin" || role === "Employee") && (
                  <Pressable onPress={() => toggleStage(container.id, stage)}>
                    <View style={[styles.checkbox, container.stages[stage] && styles.checked]} />
                  </Pressable>
                )}
              </View>
            ))}
          </List.Accordion>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f2f2f2" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  searchInput: { borderWidth: 1, borderColor: "#ccc", borderRadius: 5, padding: 10, backgroundColor: "#fff" },
  accordion: { backgroundColor: "#fff", marginBottom: 5 },
  stageRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 10 },
  checkbox: { width: 20, height: 20, borderWidth: 1, borderColor: "#000", backgroundColor: "#fff" },
  checked: { backgroundColor: "#000" },
});
