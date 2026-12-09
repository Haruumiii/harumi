# Revisão de código: GoalManager.abandon

Reli a função GoalManager.abandon, que atualiza o status de um objetivo para 'abandoned' e grava o motivo e o tempo. Minha proposta acertou em simplificar a verificação do status, mas errou ao omitir a validação do motivo. Eu faria a mesma coisa, mas com um campo único para evitar repetições. A função precisa ser mais direta, sem passos extras que não agregam valor.
