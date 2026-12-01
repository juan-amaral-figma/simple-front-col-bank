import { AccountCard, Badge, Button, Divider, Icon, IconButton, QuickAction, TransactionItem } from "@col-bank/react";
import { acoes, conta, movimentacoes } from "./dados.mock";
import "./Inicial.css";

export default function TelaInicial() {
  return (
    <main className="pagina-inicial">
      <header className="saudacao"><h1>Ola, {conta.nome}!</h1></header>

      <section className="sua-conta" aria-label="Sua conta">
        <AccountCard accountType={conta.tipo} accountNumber={conta.numero} balance={conta.saldo}
          balanceLabel="Saldo disponível"
          icon={<Icon name="wallet" />} divider={<Divider />}
          visibilityButton={<IconButton size="sm"
            icon={<Icon name="eye" />} aria-label="Ocultar saldo" />}
        />
        <Button hierarchy="secondary" size="md">Ver extrato</Button>
      </section>

      <section className="acoes-rapidas" aria-label="Ações rápidas">
        <div className="atalhos-bancarios">
          {acoes.map(acao => <QuickAction key={acao.nome} label={acao.nome}
            actionButton={<IconButton size="md" icon={<Icon name={acao.icone} />}
              aria-label={acao.nome} />} />)}
        </div>
      </section>

      <section id="movimentacoes" className="historico" aria-label="Últimas movimentações">
        <div className="historico-cabecalho">
          <Button hierarchy="tertiary" size="sm">Ver todas</Button>
        </div>
        <div id="lista-movimentacoes" className="lista-movimentacoes" role="list" aria-label="Movimentações">
          {movimentacoes.map(movimento => (
            <div key={movimento.id} className="movimentacao" role="listitem" data-entrada={movimento.entrada}>
              <TransactionItem
                transactionName={movimento.nome}
                date={movimento.data}
                amount={movimento.valor}
                direction={movimento.entrada ? "incoming" : "outgoing"}
                status={movimento.status === "Pendente" ? "pending" : "completed"}
                icon={<Icon name={movimento.icone} />}
                statusBadge={<Badge label={movimento.status} tone={movimento.entrada ? "success" : "neutral"}
                  icon={movimento.entrada ? <Icon name="check" size={16} /> : undefined} />}
              />
              <span className="movimentacao-valor">{movimento.entrada ? "+" : "−"}R$ {movimento.valor}</span>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
