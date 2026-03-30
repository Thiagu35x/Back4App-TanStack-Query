import {
  adicionarTarefa,
  atualizarTarefa,
  deletarTarefa,
  getTarefas
} from "@/back4app";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

export default function TarefasPage() {
  const queryClient = useQueryClient();
  const [descricao, setDescricao] = useState("");

  // Busca as tarefas
  const { data, isFetching } = useQuery({
    queryKey: ["tarefas"],
    queryFn: getTarefas,
  });

  // Mutação para ADICIONAR (POST)
  const mutationAdd = useMutation({
    mutationFn: (nova) => adicionarTarefa(nova),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tarefas"] }),
  });

  // Mutação para o Switch (PUT)
  const mutationUpdate = useMutation({
    mutationFn: (item) => atualizarTarefa(item.objectId, !item.concluida),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tarefas"] }),
  });

  // Mutação para o Botão (DELETE)
  const mutationDelete = useMutation({
    mutationFn: (id) => deletarTarefa(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tarefas"] }),
  });

  async function handleAdicionarTarefaPress() {
    if (descricao.trim() === "") {
      Alert.alert("Descrição inválida", "Preencha a descrição da tarefa");
      return;
    }
    mutationAdd.mutate({ descricao, concluida: false });
    setDescricao("");
  }

  return (
    <View style={styles.container}>
      {(isFetching || mutationAdd.isPending) && <ActivityIndicator size="large" />}
      
      <TextInput
        style={styles.input}
        placeholder="O que precisa ser feito?"
        value={descricao}
        onChangeText={setDescricao}
      />
      
      <Button
        title="Adicionar Tarefa"
        onPress={handleAdicionarTarefaPress}
        disabled={mutationAdd.isPending}
      />

      <View style={styles.hr} />

      <View style={styles.tasksContainer}>
        {data?.map((t) => (
          <View key={t.objectId} style={styles.taskRow}>
            <Text style={[styles.taskText, t.concluida && styles.strikethroughText]}>
              {t.descricao}
            </Text>

            {/* Switch para marcar como concluída (Método PUT) */}
            <Switch
              value={t.concluida}
              onValueChange={() => mutationUpdate.mutate(t)}
            />

            {/* Botão para deletar (Método DELETE) */}
            <Button
              title="X"
              color="red"
              onPress={() => mutationDelete.mutate(t.objectId)}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  hr: {
    height: 1,
    backgroundColor: "#eee",
    width: "100%",
    marginVertical: 20,
  },
  tasksContainer: {
    width: "100%",
  },
  taskRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  taskText: {
    flex: 1,
    fontSize: 16,
  },
  strikethroughText: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});