import axios from "axios";

const urlBase = "https://parseapi.back4app.com/classes/Tarefa";

const headers = {
  "X-Parse-Application-Id": "QxMO5C0qbLc6n5vGhMATaRfww52VmdtbdRpHzTP6",
  "X-Parse-JavaScript-Key": "xt9c27cH1TtSwBDI4k5U43dMivifEeQj8DX06euf",
};

const headersJson = {
  ...headers,
  "Content-Type": "application/json",
};

export async function getTarefas() {
  const response = await axios.get(urlBase, { headers });
  return response.data.results;
}

export async function adicionarTarefa(novaTarefa) {
  const response = await axios.post(urlBase, novaTarefa, { headers: headersJson });
  return response.data;
}

// MÉTODO PUT (Requisito da atividade)
export async function atualizarTarefa(objectId, concluida) {
  const response = await axios.put(`${urlBase}/${objectId}`, { concluida }, {
    headers: headersJson,
  });
  return response.data;
}

// MÉTODO DELETE (Requisito da atividade)
export async function deletarTarefa(objectId) {
  const response = await axios.delete(`${urlBase}/${objectId}`, {
    headers: headers,
  });
  return response.data;
}