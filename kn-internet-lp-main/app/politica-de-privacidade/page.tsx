import type { Metadata } from 'next'
import Link from 'next/link'
import { ShieldCheck } from 'lucide-react'
import { Footer } from '@/components/landing/footer'

export const metadata: Metadata = {
  title: 'Política de Privacidade | KN Internet',
  description:
    'Política de Privacidade e Proteção de Dados da KN Internet, em conformidade com a LGPD (Lei nº 13.709/2018).',
  robots: { index: true, follow: true },
}

const ATUALIZACAO = '15 de dezembro de 2026'
const EMAIL_DPO = 'privacidade@kninternet.com.br'

function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="font-display mb-3 text-xl font-extrabold text-kn-blue">
        {n}. {title}
      </h2>
      <div className="space-y-3 text-[15px] leading-relaxed text-kn-blue/75">{children}</div>
    </section>
  )
}

function EmailDpo() {
  return (
    <a href={`mailto:${EMAIL_DPO}`} className="font-semibold text-kn-orange hover:underline">
      {EMAIL_DPO}
    </a>
  )
}

export default function PoliticaDePrivacidadePage() {
  return (
    <>
      <main className="min-h-screen bg-white pb-20 pt-28">
        <div className="container mx-auto max-w-3xl px-5">
          <div className="mb-12">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-kn-blue/10 bg-kn-blue/6 px-3 py-1.5">
              <ShieldCheck className="h-4 w-4 text-kn-orange" />
              <span className="text-sm font-semibold text-kn-blue">LGPD</span>
            </div>
            <h1 className="font-display mb-3 text-3xl font-extrabold text-kn-blue md:text-4xl">
              Política de Privacidade
            </h1>
            <p className="text-sm text-kn-blue/50">Última atualização: {ATUALIZACAO}</p>
          </div>

          <p className="mb-10 text-[15px] leading-relaxed text-kn-blue/75">
            Esta Política de Privacidade descreve como a KN Internet trata os dados pessoais coletados por
            meio do site <strong>kninternet.com.br</strong> (consulta de cobertura e lista de espera) e do
            formulário de cadastro em <strong>cadastro.kninternet.com.br</strong>, em conformidade com a Lei
            Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD). Ao enviar seus dados por qualquer um
            desses canais, você declara estar ciente das condições aqui descritas.
          </p>

          <Section n="1" title="Controladora dos dados">
            <p>A controladora responsável pelo tratamento dos seus dados pessoais é:</p>
            <div className="mt-1 rounded-xl border border-gray-100 bg-kn-blue/[0.03] p-5">
              <p>
                <strong className="text-kn-blue">KN Serviço de Informática e Telecomunicações LTDA</strong>{' '}
                (KN Internet)
              </p>
              <p>CNPJ: 70.450.078/0001-93</p>
              <p>Rua Sete de Setembro, nº 71, Sala 1801 — Centro</p>
              <p>Rio de Janeiro/RJ — CEP 20050-005</p>
            </div>
          </Section>

          <Section n="2" title="Encarregado pelo tratamento de dados (DPO)">
            <p>
              Para exercer seus direitos ou esclarecer dúvidas sobre o tratamento dos seus dados, entre em
              contato com nosso Encarregado de Proteção de Dados pelo e-mail: <EmailDpo />
            </p>
          </Section>

          <Section n="3" title="Dados que coletamos">
            <p>
              <strong className="text-kn-blue">Na consulta de cobertura e na lista de espera</strong> (quando o
              seu endereço ainda não é atendido):
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Nome, e-mail e telefone/WhatsApp (quando informados);</li>
              <li>CEP, cidade e bairro;</li>
              <li>Registro do seu consentimento: data, hora e endereço IP do aceite desta política.</li>
            </ul>
            <p>
              <strong className="text-kn-blue">No formulário de cadastro</strong> (contratação):
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Dados de identificação:</strong> nome completo ou razão social, CPF ou CNPJ.
              </li>
              <li>
                <strong>Dados de contato:</strong> e-mail e telefone/WhatsApp.
              </li>
              <li>
                <strong>Dados de endereço:</strong> CEP, logradouro, número, complemento, bairro, cidade e
                estado do local de instalação.
              </li>
              <li>
                <strong>Dados do plano:</strong> velocidade contratada, valor e dia de vencimento escolhido.
              </li>
            </ul>
            <p>
              <strong className="text-kn-blue">Em ambos os canais:</strong> dados de navegação coletados por
              cookies e tecnologias similares (ver seção 7).
            </p>
          </Section>

          <Section n="4" title="Finalidade e base legal do tratamento">
            <p>Seus dados são tratados para as seguintes finalidades:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Lista de espera</strong> — avisar você quando a KN Internet passar a atender o seu
                endereço. Base legal: consentimento (art. 7º, I, LGPD).
              </li>
              <li>
                <strong>Execução do cadastro e do contrato de prestação de serviço</strong> — base legal:
                execução de contrato e procedimentos preliminares (art. 7º, V, LGPD).
              </li>
              <li>
                <strong>Contato pela nossa equipe de atendimento</strong> para concluir a contratação e agendar
                a instalação — base legal: execução de contrato (art. 7º, V, LGPD).
              </li>
              <li>
                <strong>Cobrança e faturamento</strong> — base legal: execução de contrato e cumprimento de
                obrigação legal (art. 7º, II e V, LGPD).
              </li>
              <li>
                <strong>Métricas e melhoria da nossa comunicação e campanhas</strong> — base legal:
                consentimento (art. 7º, I, LGPD), fornecido por meio do banner de cookies.
              </li>
            </ul>
          </Section>

          <Section n="5" title="Compartilhamento de dados">
            <p>
              Seus dados podem ser compartilhados com os seguintes terceiros, exclusivamente para as
              finalidades descritas nesta política:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>SGP (TSMX Tecnologia):</strong> sistema de gestão de provedores utilizado para
                gerenciar seu cadastro e contrato.
              </li>
              <li>
                <strong>Meta (Facebook/Instagram) e Google:</strong> plataformas de análise e publicidade,
                mediante seu consentimento, para medição de campanhas.
              </li>
              <li>
                <strong>Plataforma de atendimento (chat do site):</strong> ferramenta utilizada para responder
                às mensagens que você nos envia pelo chat.
              </li>
            </ul>
            <p>
              Não vendemos nem cedemos seus dados pessoais a terceiros para fins não relacionados à prestação
              do serviço.
            </p>
          </Section>

          <Section n="6" title="Retenção e eliminação">
            <p>
              Os dados de clientes ativos são mantidos durante toda a vigência do contrato e pelo prazo legal
              exigido após seu término. Os dados de pessoas que preencheram o cadastro mas{' '}
              <strong>não concluíram a contratação</strong>, e os dados da <strong>lista de espera</strong>,
              são mantidos por até <strong>12 meses</strong> e, após esse período, são eliminados ou
              anonimizados.
            </p>
          </Section>

          <Section n="7" title="Cookies e tecnologias de rastreamento">
            <p>
              Utilizamos cookies e tecnologias similares (Google Analytics, Google Tag Manager e Meta Pixel)
              para entender como você utiliza nossos sites e melhorar nossas campanhas. Os cookies de análise e
              marketing só são ativados <strong>mediante o seu consentimento</strong>, coletado por meio do
              banner exibido ao acessar o site. Você pode revogar o consentimento a qualquer momento nas
              configurações do seu navegador.
            </p>
          </Section>

          <Section n="8" title="Seus direitos como titular">
            <p>Nos termos do art. 18 da LGPD, você tem direito a:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Confirmar a existência de tratamento dos seus dados;</li>
              <li>Acessar seus dados;</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados;</li>
              <li>
                Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em
                desconformidade com a lei;
              </li>
              <li>Solicitar a portabilidade dos dados;</li>
              <li>Revogar o consentimento, inclusive para sair da lista de espera;</li>
              <li>Ser informado sobre com quem seus dados foram compartilhados.</li>
            </ul>
            <p>
              Para exercer qualquer desses direitos, envie um e-mail para <EmailDpo />.
            </p>
          </Section>

          <Section n="9" title="Segurança">
            <p>
              Adotamos medidas técnicas e administrativas para proteger seus dados contra acessos não
              autorizados e situações de destruição, perda, alteração ou difusão indevida, incluindo
              transmissão criptografada (HTTPS) e controle de acesso aos sistemas.
            </p>
          </Section>

          <Section n="10" title="Alterações desta política">
            <p>
              Esta política pode ser atualizada a qualquer momento. A data da última atualização é indicada no
              topo deste documento. Recomendamos a consulta periódica.
            </p>
          </Section>

          <div className="mt-12 border-t border-gray-100 pt-6 text-center">
            <Link href="/" className="text-sm font-semibold text-kn-orange hover:underline">
              ← Voltar ao site
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
