// Simulação local do agendamento de entregas de dezembro.
const pacotes = []

function enviar(data, mensagem) {
  pacotes.push({ data, mensagem })
}

enviar("25/12", "Feliz Natal!")
enviar("29/12", "Parabéns, Caio!")

console.table(pacotes)
