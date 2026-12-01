import type { IconName } from "@col-bank/react";

export const conta = {
  nome: "Juan",
  tipo: "Conta corrente",
  numero: "Ag. 0001 · Conta •••• 4582",
  saldo: "R$ 12.480,50",
};

export const acoes = [
  { nome: "Transferir", icone: "transfer" },
  { nome: "Pagar", icone: "payment" },
  { nome: "Depositar", icone: "wallet" },
] as const;

export interface Movimentacao {
  id: string;
  nome: string;
  data: string;
  valor: string;
  entrada: boolean;
  status: "Recebido" | "Concluído" | "Pendente";
  icone: IconName;
}

export const movimentacoes: Movimentacao[] = [
  { id: "salario", nome: "Salário", data: "Hoje · 08:30", valor: "5.200,00", entrada: true, status: "Recebido", icone: "wallet" },
  { id: "mercado", nome: "Supermercado", data: "Ontem · 18:42", valor: "248,90", entrada: false, status: "Concluído", icone: "payment" },
  { id: "transferencia", nome: "Transferência", data: "Ontem · 14:15", valor: "150,00", entrada: false, status: "Pendente", icone: "transfer" },
];
