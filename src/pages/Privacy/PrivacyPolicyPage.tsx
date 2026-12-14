import { Link } from "react-router-dom";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";

const LAST_UPDATED = "14 de dezembro de 2026";
const CONTACT_EMAIL = "contato@musicpostr.app";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Voltar */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para a página inicial
        </Link>

        {/* Cabeçalho */}
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 mb-8 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary mb-4">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>LGPD (Lei nº 13.709/2018) • GDPR • Google Play & App Store</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            A sua privacidade é fundamental para nós. Esta Política de Privacidade
            explica de forma transparente como o aplicativo e o site{" "}
            <strong className="text-foreground">Musicpostr</strong> coletam,
            utilizam, armazenam e protegem seus dados pessoais, em conformidade com
            a Lei Geral de Proteção de Dados (LGPD — Brasil), o Regulamento Geral
            sobre a Proteção de Dados (GDPR — União Europeia) e as diretrizes da
            Google Play Store e da Apple App Store.
          </p>
          <p className="mt-4 text-xs font-medium text-muted-foreground">
            Última atualização: <strong className="text-foreground">{LAST_UPDATED}</strong>
          </p>
        </div>

        {/* Conteúdo */}
        <article className="space-y-8 text-sm sm:text-base text-muted-foreground leading-relaxed">
          <section className="rounded-2xl border border-border bg-card/60 p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              1. Controlador de Dados e Contato
            </h2>
            <p>
              O controlador responsável pelo tratamento dos dados pessoais coletados
              no Musicpostr pode ser contatado diretamente pelo e-mail do nosso
              canal de privacidade e encarregado de dados (DPO):{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section className="rounded-2xl border border-border bg-card/60 p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              2. Dados Pessoais que Coletamos
            </h2>
            <p>
              Coletamos apenas os dados estritamente necessários para oferecer a
              experiência completa da rede social musical:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Dados de conta e perfil:</strong>{" "}
                nome de exibição, nome de usuário (<code className="text-foreground">@username</code>),
                endereço de e-mail, biografia opcional, links sociais opcionais e
                imagens de avatar/capa escolhidas por você.
              </li>
              <li>
                <strong className="text-foreground">Autenticação:</strong>{" "}
                credenciais criptografadas de e-mail/senha ou identificador básico
                de perfil retornado pelo provedor de login social (como{" "}
                <strong className="text-foreground">Google</strong>), quando você
                opta por utilizá-lo.
              </li>
              <li>
                <strong className="text-foreground">Conteúdo gerado por você (UGC):</strong>{" "}
                avaliações e notas de álbuns (1 a 10), resenhas, faixas favoritadas,
                listas personalizadas, álbuns marcados como ouvidos ou favoritos,
                artistas seguidos (incluindo status Superfã), curtidas, comentários,
                respostas, participações em comunidades de álbuns, conexões de
                amizade, contas silenciadas/bloqueadas e denúncias de abuso.
              </li>
              <li>
                <strong className="text-foreground">Permissões opcionais do dispositivo:</strong>{" "}
                acesso à galeria de fotos e/ou câmera é solicitado{" "}
                <em>somente</em> quando você escolhe alterar sua foto de perfil/capa
                ou salvar um card de avaliação na galeria. Nunca acessamos arquivos
                em segundo plano.
              </li>
              <li>
                <strong className="text-foreground">Preferências e cache técnico:</strong>{" "}
                tema escolhido (claro/escuro), idioma, preferências de privacidade e
                cache local de capas/metadados musicais para melhorar o desempenho.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-card/60 p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              3. Finalidades e Bases Legais do Tratamento
            </h2>
            <p>Utilizamos seus dados pessoais com as seguintes finalidades e bases legais (Art. 7º da LGPD e Art. 6º do GDPR):</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Execução do serviço:</strong>{" "}
                criar e manter sua conta, exibir seu perfil, sincronizar suas
                avaliações, listas, favoritos, amizades, notificações e comunidades.
              </li>
              <li>
                <strong className="text-foreground">Consentimento:</strong>{" "}
                utilização de permissões opcionais do aparelho (galeria/câmera) e
                preferências de notificações, que podem ser revogadas a qualquer
                momento nas configurações do dispositivo ou do app.
              </li>
              <li>
                <strong className="text-foreground">Legítimo interesse e segurança:</strong>{" "}
                proteger a plataforma contra spam, fraudes, abuso e contas
                indesejadas, além de corrigir falhas técnicas e aprimorar a
                estabilidade do aplicativo.
              </li>
              <li>
                <strong className="text-foreground">Cumprimento de obrigação legal:</strong>{" "}
                atender a eventuais requisições judiciais ou regulatórias aplicáveis.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-card/60 p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              4. Compartilhamento de Dados e Serviços Terceiros
            </h2>
            <p>
              <strong className="text-foreground">
                O Musicpostr não vende, aluga nem comercializa seus dados pessoais
                para terceiros.
              </strong>{" "}
              Compartilhamos dados apenas com operadores essenciais para o
              funcionamento técnico do app:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-foreground">Supabase:</strong> infraestrutura
                de banco de dados (PostgreSQL com políticas de segurança em nível de
                linha — RLS), autenticação e armazenamento seguro de mídias de perfil.
              </li>
              <li>
                <strong className="text-foreground">Google (OAuth):</strong>{" "}
                utilizado exclusivamente quando você escolhe fazer login com sua
                conta Google.
              </li>
              <li>
                <strong className="text-foreground">APIs de catálogo musical:</strong>{" "}
                Genius, MusicBrainz, Deezer, Apple Music/iTunes, Cover Art Archive,
                Wikipedia e Wikidata são consultadas apenas com nomes de álbuns,
                faixas e artistas para exibir capas, discografias, créditos e
                premiações — sem envio de dados pessoais identificáveis.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-card/60 p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              5. Segurança e Retenção de Dados
            </h2>
            <p>
              Adotamos medidas técnicas e organizacionais compatíveis com o mercado
              para proteger suas informações, incluindo transmissão criptografada via
              HTTPS/TLS, armazenamento seguro de senhas com hash, políticas de
              Row-Level Security (RLS) no banco de dados e controle estrito de
              acesso administrativo.
            </p>
            <p>
              Mantemos seus dados pessoais apenas pelo tempo necessário para manter
              sua conta ativa e cumprir obrigações legais. Ao excluir sua conta,
              seus dados pessoais são removidos definitivamente de nossos sistemas.
            </p>
          </section>

          <section className="rounded-2xl border border-border bg-card/60 p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              6. Seus Direitos (LGPD e GDPR)
            </h2>
            <p>
              Você pode exercer a qualquer momento os seguintes direitos sobre seus
              dados pessoais:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Confirmar a existência de tratamento e acessar seus dados;</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados;</li>
              <li>Solicitar a anonimização, bloqueio ou eliminação de dados;</li>
              <li>
                Exportar seus dados em formato portátil (JSON) diretamente na tela de{" "}
                <strong className="text-foreground">Configurações</strong> do app;
              </li>
              <li>Revogar o consentimento para permissões opcionais;</li>
              <li>Solicitar informações sobre compartilhamento com terceiros.</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-primary/30 bg-primary/5 p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              7. Exclusão de Conta e Dados
            </h2>
            <p>
              Você tem controle total para excluir sua conta e todos os dados
              associados (perfil, avaliações, comentários, listas, favoritos e
              amizades):
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-foreground">Pelo aplicativo:</strong> acesse{" "}
                <em>Perfil → Configurações → Conta</em> e utilize a opção de exclusão
                de conta.
              </li>
              <li>
                <strong className="text-foreground">Por e-mail:</strong> envie uma
                solicitação para{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Exclus%C3%A3o%20de%20Conta%20-%20Musicpostr`}
                  className="font-semibold text-primary hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                informando o e-mail ou <code className="text-foreground">@username</code>{" "}
                cadastrado. Concluímos a exclusão definitiva em até{" "}
                <strong className="text-foreground">15 dias corridos</strong>.
              </li>
            </ul>
          </section>

          <section className="rounded-2xl border border-border bg-card/60 p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              8. Privacidade de Crianças e Adolescentes
            </h2>
            <p>
              O Musicpostr não é direcionado a menores de 13 anos (ou idade mínima
              equivalente conforme a legislação local). Não coletamos
              intencionalmente dados pessoais de crianças. Caso você seja pai, mãe ou
              responsável legal e acredite que uma criança forneceu dados sem
              autorização, entre em contato pelo e-mail{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              para remoção imediata.
            </p>
          </section>

          <section className="rounded-2xl border border-border bg-card/60 p-6 space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              9. Alterações nesta Política
            </h2>
            <p>
              Esta Política de Privacidade pode ser atualizada periodicamente para
              refletir melhorias no aplicativo ou exigências legais. Sempre que
              houver mudanças relevantes, atualizaremos a data no topo desta página e
              comunicaremos os usuários dentro do aplicativo.
            </p>
          </section>
        </article>

        {/* Rodapé da página */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2 font-bold text-foreground">
            <img
              src="/icon_transparent_48x48.png"
              alt="Musicpostr"
              className="h-5 w-5 object-contain"
            />
            <span>Musicpostr</span>
          </div>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
          >
            <Mail className="h-3.5 w-3.5" />
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </div>
  );
}
