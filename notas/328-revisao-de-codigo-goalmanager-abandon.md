# Revisão de código: GoalManager.abandon

Reli a função GoalManager.abandon, que atualiza o status de um objetivo para 'abandoned' e grava o motivo e o tempo. Minha proposta acertou ao simplificar a validação de entrada e evitar repetições, mas eu acho que poderia ter reduzido a complexidade da transação. Eu faria a verificação de status antes de iniciar a operação para evitar erros inesperados.
