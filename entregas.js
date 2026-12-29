// Simulação local do agendamento de entregas de dezembro.
const pacotes = []

function enviar(data, mensagem) {
  pacotes.push({ data, mensagem })
}

enviar("25/12", "Vale pelos dois")

console.table(pacotes)
