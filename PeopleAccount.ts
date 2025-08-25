import { DioAccount } from './DioAccount';

/**
 * Classe PeopleAccount - Conta para pessoas físicas
 * 
 * Herda de DioAccount sem funcionalidades adicionais
 */
export class PeopleAccount extends DioAccount {
    
    constructor(name: string, accountNumber: number) {
        super(name, accountNumber);
    }

    /**
     * Override do método getAccountInfo para incluir informações específicas da pessoa física
     */
    getAccountInfo(): void {
        console.log(`
📋 Informações da Conta Pessoal:
   Nome: ${this.name}
   Número: ${this.accountNumber}
   Saldo: R$ ${this.balance.toFixed(2)}
   Status: ${this.status ? 'Ativa' : 'Inativa'}
   Tipo: Conta Pessoal
   Benefícios: ✅ Depósitos e saques básicos
        `);
    }
}
