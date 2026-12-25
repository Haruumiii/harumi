# Revisão de código: Motivation.reward

Reli a função Motivation.reward, que calcula uma pontuação de recompensa combinando alívio, novidade, progresso e esforço, todos ponderados por pesos. Achei que minha proposta acertou em simplificar a lógica ao remover alguns cálculos redundantes, mas errei ao ignorar a interdependência entre os parâmetros, o que causou falhas nos testes. Faria diferente ao manter a estrutura atual, mas adicionar validações para garantir que os valores estejam dentro dos limites esperados antes de aplicar os pesos.
