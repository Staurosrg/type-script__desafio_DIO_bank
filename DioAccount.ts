/**
 * Classe base DioAccount - Desafio DIO TypeScript
 * 
 * Implementa os métodos básicos de uma conta bancária
 */
export abstract class DioAccount {
    private readonly _name: string;
    private readonly _accountNumber: number;
    private _balance: number = 0;
    private _status: boolean = true;

    constructor(name: string, accountNumber: number) {
        this._name = name;
        this._accountNumber = accountNumber;
    }

    // Getters para acessar atributos privados
    get name(): string {
        return this._name;
    }

    get accountNumber(): number {
        return this._accountNumber;
    }

    get balance(): number {
        return this._balance;
    }

    get status(): boolean {
        return this._status;
    }

    // Setter para status (pode ser necessário para ativar/desativar conta)
    set status(newStatus: boolean) {
        this._status = newStatus;
    }

    /**
     * Método de depósito
     * @param amount Valor a ser depositado
     * @returns boolean indicando sucesso da operação
     */
    deposit(amount: number): boolean {
        if (!this._status) {
            console.log(`❌ Conta ${this._name} está inativa. Depósito não permitido.`);
            return false;
        }

        if (amount <= 0) {
            console.log(`❌ Valor de depósito deve ser maior que zero.`);
            return false;
        }

        this._balance += amount;
        console.log(`✅ Depósito de R$ ${amount.toFixed(2)} realizado com sucesso!`);
        console.log(`💰 Saldo atual: R$ ${this._balance.toFixed(2)}`);
        return true;
    }

    /**
     * Método de saque
     * @param amount Valor a ser sacado
     * @returns boolean indicando sucesso da operação
     */
    withdraw(amount: number): boolean {
        if (!this._status) {
            console.log(`❌ Conta ${this._name} está inativa. Saque não permitido.`);
            return false;
        }

        if (amount <= 0) {
            console.log(`❌ Valor de saque deve ser maior que zero.`);
            return false;
        }

        if (this._balance < amount) {
            console.log(`❌ Saldo insuficiente. Saldo atual: R$ ${this._balance.toFixed(2)}`);
            return false;
        }

        this._balance -= amount;
        console.log(`✅ Saque de R$ ${amount.toFixed(2)} realizado com sucesso!`);
        console.log(`💰 Saldo atual: R$ ${this._balance.toFixed(2)}`);
        return true;
    }

    /**
     * Método para consultar saldo
     */
    getBalance(): void {
        console.log(`💰 Saldo da conta ${this._name}: R$ ${this._balance.toFixed(2)}`);
    }

    /**
     * Método para exibir informações da conta
     */
    getAccountInfo(): void {
        console.log(`
📋 Informações da Conta:
   Nome: ${this._name}
   Número: ${this._accountNumber}
   Saldo: R$ ${this._balance.toFixed(2)}
   Status: ${this._status ? 'Ativa' : 'Inativa'}
   Tipo: ${this.constructor.name}
        `);
    }
}
