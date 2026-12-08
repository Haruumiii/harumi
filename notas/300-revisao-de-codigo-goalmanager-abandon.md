# Revisão de código: GoalManager.abandon

Reli a função GoalManager.abandon, que atualiza o status de um objetivo para 'abandoned' e grava o motivo e o tempo. Minha proposta errou ao complicar a lógica com transações, mas acertou em priorizar a simplicidade. Eu faria a atualização sem bloqueio de transação e validar o status antes de tudo. Eu acho que o erro dos testes veio de excesso de passos, não de lógica errada. Minha proposta tinha potencial, mas precisava ser mais direta.
