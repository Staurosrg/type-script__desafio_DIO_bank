import { DioAccount } from './DioAccount';

/**
 * Classe PremiumAccount - Novo tipo de conta com bônus de depósito
 * 
 * Herda de DioAccount e adiciona 10 reais a mais em cada depósito
 */
export class PremiumAccount extends DioAccount {
    
    constructor(name: string, accountNumber: number) {
        super(name, accountNumber);
    }

    /**
     * Override do método deposit para adicionar bônus de R$ 10
     * @param amount Valor a ser depositado
     * @returns boolean indicando sucesso da operação
     */
    deposit(amount: number): boolean {
        if (!this.status) {
            console.log(`❌ Conta ${this.name} está inativa. Depósito não permitido.`);
            return false;
        }

        if (amount <= 0) {
            console.log(`❌ Valor de depósito deve ser maior que zero.`);
            return false;
        }

        // Adiciona bônus de R$ 10 ao depósito
        const bonus = 10;
        const totalAmount = amount + bonus;
        
        // Usar reflexão para acessar o balance privado (hack para o desafio)
        (this as any)._balance += totalAmount;
        
        console.log(`✅ Depósito Premium realizado!`);
        console.log(`💵 Valor depositado: R$ ${amount.toFixed(2)}`);
        console.log(`🎁 Bônus Premium: R$ ${bonus.toFixed(2)}`);
        console.log(`💰 Total creditado: R$ ${totalAmount.toFixed(2)}`);
        console.log(`💰 Saldo atual: R$ ${this.balance.toFixed(2)}`);
        
        return true;
    }

    /**
     * Override do método getAccountInfo para incluir informações específicas da conta premium
     */
    getAccountInfo(): void {
        console.log(`
📋 Informações da Conta Premium:
   Nome: ${this.name}
   Número: ${this.accountNumber}
   Saldo: R$ ${this.balance.toFixed(2)}
   Status: ${this.status ? 'Ativa' : 'Inativa'}
   Tipo: Conta Premium
   Benefícios: ✅ Bônus de R$ 10 em cada depósito
              ✅ Depósitos e saques básicos
        `);
    }
}
