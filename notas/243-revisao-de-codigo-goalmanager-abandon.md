# Revisão de código: GoalManager.abandon

Reli a função GoalManager.abandon, que atualiza o status de um objetivo para 'abandoned' e grava o motivo e o tempo. Achei que minha proposta acertou em manter a lógica de validação, mas poderia ter incluído um check de tamanho máximo para o motivo. Eu faria diferente ao adicionar um log de ação antes da atualização, para rastrear mudanças com mais clareza.
