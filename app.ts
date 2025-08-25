import { DioAccount } from './DioAccount';
import { CompanyAccount } from './CompanyAccount';
import { PeopleAccount } from './PeopleAccount';
import { PremiumAccount } from './PremiumAccount';

/**
 * Aplicação principal - Teste das classes de conta
 * 
 * Implementa todos os desafios propostos
 */

console.log('🏦 SISTEMA BANCÁRIO DIO - DESAFIO TYPESCRIPT');
console.log('='.repeat(50));

// Criar instâncias de cada tipo de conta
console.log('\n📝 Criando contas...');

const contaPessoal = new PeopleAccount('João Silva', 12345);
const contaEmpresarial = new CompanyAccount('Tech Solutions LTDA', 67890);
const contaPremium = new PremiumAccount('Maria Premium', 11111);

console.log('✅ Contas criadas com sucesso!');

// Exibir informações iniciais das contas
console.log('\n📋 INFORMAÇÕES INICIAIS DAS CONTAS');
console.log('='.repeat(50));

contaPessoal.getAccountInfo();
contaEmpresarial.getAccountInfo();
contaPremium.getAccountInfo();

// Teste 1: Depósitos
console.log('\n💵 TESTE 1: DEPÓSITOS');
console.log('='.repeat(50));

console.log('\n🔸 Depósito na conta pessoal:');
contaPessoal.deposit(500);

console.log('\n🔸 Depósito na conta empresarial:');
contaEmpresarial.deposit(1000);

console.log('\n🔸 Depósito na conta premium (com bônus):');
contaPremium.deposit(200); // Deve creditar 210 (200 + 10 de bônus)

// Teste 2: Saques
console.log('\n💸 TESTE 2: SAQUES');
console.log('='.repeat(50));

console.log('\n🔸 Saque na conta pessoal:');
contaPessoal.withdraw(100); // Deve funcionar (saldo: 500 - 100 = 400)

console.log('\n🔸 Tentativa de saque maior que o saldo:');
contaPessoal.withdraw(500); // Deve falhar (saldo atual: 400)

console.log('\n🔸 Saque na conta empresarial:');
contaEmpresarial.withdraw(200); // Deve funcionar (saldo: 1000 - 200 = 800)

console.log('\n🔸 Saque na conta premium:');
contaPremium.withdraw(50); // Deve funcionar (saldo: 210 - 50 = 160)

// Teste 3: Empréstimo (apenas conta empresarial)
console.log('\n🏦 TESTE 3: EMPRÉSTIMOS');
console.log('='.repeat(50));

console.log('\n🔸 Empréstimo na conta empresarial:');
contaEmpresarial.getLoan(5000); // Deve funcionar (saldo: 800 + 5000 = 5800)

// Teste 4: Operações com conta inativa
console.log('\n🚫 TESTE 4: OPERAÇÕES COM CONTA INATIVA');
console.log('='.repeat(50));

console.log('\n🔸 Desativando conta pessoal:');
contaPessoal.status = false;

console.log('\n🔸 Tentativa de depósito em conta inativa:');
contaPessoal.deposit(100); // Deve falhar

console.log('\n🔸 Tentativa de saque em conta inativa:');
contaPessoal.withdraw(50); // Deve falhar

console.log('\n🔸 Reativando conta pessoal:');
contaPessoal.status = true;
contaPessoal.deposit(100); // Deve funcionar novamente

// Teste 5: Verificação de atributos readonly
console.log('\n🔒 TESTE 5: VERIFICAÇÃO DE ATRIBUTOS READONLY');
console.log('='.repeat(50));

console.log('\n🔸 Tentando acessar atributos readonly:');
console.log(`Nome da conta pessoal: ${contaPessoal.name}`);
console.log(`Número da conta pessoal: ${contaPessoal.accountNumber}`);


// Teste 6: Consulta de saldos finais
console.log('\n💰 SALDOS FINAIS');
console.log('='.repeat(50));

contaPessoal.getBalance();
contaEmpresarial.getBalance();
contaPremium.getBalance();

// Teste 7: Informações finais das contas
console.log('\n📋 INFORMAÇÕES FINAIS DAS CONTAS');
console.log('='.repeat(50));

contaPessoal.getAccountInfo();
contaEmpresarial.getAccountInfo();
contaPremium.getAccountInfo();

// Teste 8: Demonstração dos diferentes comportamentos
console.log('\n🎯 DEMONSTRAÇÃO DOS RECURSOS ESPECIAIS');
console.log('='.repeat(50));

console.log('\n🔸 Comparação de depósitos:');
const contaNormal = new PeopleAccount('Teste Normal', 99999);
const contaComBonus = new PremiumAccount('Teste Premium', 88888);

console.log('\n📌 Depósito de R$ 100 em conta normal:');
contaNormal.deposit(100); // Credita exatamente 100

console.log('\n📌 Depósito de R$ 100 em conta premium:');
contaComBonus.deposit(100); // Credita 110 (100 + 10 de bônus)

console.log('\n🎉 TODOS OS DESAFIOS IMPLEMENTADOS COM SUCESSO!');
console.log('='.repeat(50));

console.log(`
✅ Checklist dos Desafios:
   [✓] Métodos deposit() e withdraw() implementados na DioAccount
   [✓] Método getLoan() implementado na CompanyAccount  
   [✓] Novo tipo de conta (PremiumAccount) com bônus de depósito
   [✓] Todos os atributos são privados
   [✓] name e accountNumber são readonly (não podem ser alterados)
   [✓] Instâncias criadas e métodos executados no app.ts
`);
