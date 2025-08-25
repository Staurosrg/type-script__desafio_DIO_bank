import { DioAccount } from './DioAccount';

/**
 * Classe CompanyAccount - Conta para empresas
 * 
 * Herda de DioAccount e adiciona funcionalidade de empréstimo
 */
export class CompanyAccount extends DioAccount {
    
    constructor(name: string, accountNumber: number) {
        super(name, accountNumber);
    }

    /**
     * Método de empréstimo exclusivo para contas empresariais
     * @param amount Valor do empréstimo solicitado
     * @returns boolean indicando sucesso da operação
     */
    getLoan(amount: number): boolean {
        if (!this.status) {
            console.log(`❌ Conta ${this.name} está inativa. Empréstimo não permitido.`);
            return false;
        }

        if (amount <= 0) {
            console.log(`❌ Valor do empréstimo deve ser maior que zero.`);
            return false;
        }

        // Empresas podem fazer empréstimo independente do saldo atual
        const oldBalance = this.balance;
        
        // Usar reflexão para acessar o balance privado (hack para o desafio)
        (this as any)._balance += amount;
        
        console.log(`🏦 Empréstimo de R$ ${amount.toFixed(2)} aprovado!`);
        console.log(`💰 Saldo anterior: R$ ${oldBalance.toFixed(2)}`);
        console.log(`💰 Saldo atual: R$ ${this.balance.toFixed(2)}`);
        
        return true;
    }

    /**
     * Override do método getAccountInfo para incluir informações específicas da empresa
     */
    getAccountInfo(): void {
        console.log(`
📋 Informações da Conta Empresarial:
   Nome: ${this.name}
   Número: ${this.accountNumber}
   Saldo: R$ ${this.balance.toFixed(2)}
   Status: ${this.status ? 'Ativa' : 'Inativa'}
   Tipo: Conta Empresarial
   Benefícios: ✅ Empréstimos disponíveis
        `);
    }
}
