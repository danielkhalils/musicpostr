import { Link } from "react-router-dom";
import {
  Award,
  Disc,
  Heart,
  Headphones,
  ListMusic,
  Mail,
  MessageSquareHeart,
  Mic,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import "./HomePage.css";

const PLAY_STORE_URL = "https://play.google.com/store";
const APP_STORE_URL = "https://www.apple.com/br/app-store/";

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
    </svg>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
    </svg>
  );
}

function StreamingBadgeIcon({ name }: { name: string }) {
  switch (name) {
    case "Spotify":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="12" fill="#1DB954" />
          <path
            d="M17.433 16.745a.75.75 0 0 1-1.033.248c-2.827-1.728-6.386-2.119-10.578-1.162a.75.75 0 1 1-.334-1.462c4.593-1.05 8.528-.604 11.697 1.343.344.21.455.66.248 1.033zm1.39-3.084a.938.938 0 0 1-1.29.31c-3.235-1.99-8.167-2.565-11.994-1.403a.938.938 0 1 1-.548-1.792c4.372-1.328 9.805-.684 13.522 1.596a.938.938 0 0 1 .31 1.289zm.12-3.22c-3.878-2.303-10.28-2.516-13.99-1.39a1.125 1.125 0 0 1-.655-2.152c4.258-1.293 11.31-1.043 15.78 1.611a1.125 1.125 0 1 1-1.135 1.932z"
            fill="#ffffff"
          />
        </svg>
      );
    case "Apple Music":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="12" fill="#FA2D48" />
          <path
            d="M16.5 6.45c0-.1-.08-.18-.18-.18h-6.64c-.1 0-.18.08-.18.18v8.66a2.63 2.63 0 1 1-1.5-2.38V5.37c0-.15.12-.27.27-.27h7.96c.15 0 .27.12.27.27v7.54a2.63 2.63 0 1 1-1.5-2.38V6.45z"
            fill="#ffffff"
          />
        </svg>
      );
    case "YouTube Music":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="12" fill="#FF0000" />
          <circle cx="12" cy="12" r="7.2" stroke="#ffffff" strokeWidth="1.4" />
          <path d="M10.1 8.8L15.6 12L10.1 15.2V8.8Z" fill="#ffffff" />
        </svg>
      );
    case "Deezer":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="12" fill="#A238FF" />
          <path
            d="M12 18.2c-.32 0-.64-.11-.9-.33-2.66-2.22-5.3-4.38-5.3-7.31 0-2.06 1.56-3.66 3.55-3.66 1.13 0 2.09.54 2.65 1.38.56-.84 1.52-1.38 2.65-1.38 1.99 0 3.55 1.6 3.55 3.66 0 2.93-2.64 5.09-5.3 7.31-.26.22-.58.33-.9.33z"
            fill="#ffffff"
          />
        </svg>
      );
    case "Amazon Music":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="12" fill="#00A8E1" />
          <path d="M6.4 13.6c3.2 2.2 7.5 2.4 10.7.5" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M15.4 12.9l2.4.7-.6 2.3" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 8.5v2.6M11 7.2v3.9M13.5 8.1v3M16 9v2.1" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "Tidal":
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="12" fill="#0B0B0D" />
          <path
            d="M7.6 10.2L5.6 8.2 3.6 10.2 5.6 12.2 7.6 10.2zm4.4 0L10 8.2 8 10.2 10 12.2 12 10.2zm4.4 0L14.4 8.2 12.4 10.2 14.4 12.2 16.4 10.2zm-4.4 4.4L10 12.6 8 14.6 10 16.6 12 14.6zm8.4-4.4L18.4 8.2 16.4 10.2 18.4 12.2 20.4 10.2z"
            fill="#ffffff"
          />
        </svg>
      );
    default:
      return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect width="24" height="24" rx="12" fill="#FF5500" />
          <path
            d="M16.9 10.6c-.28 0-.55.05-.8.15-.3-1.85-1.9-3.25-3.83-3.25-.47 0-.93.09-1.34.25-.16.06-.2.13-.2.26v6.99c0 .15.12.27.27.27h5.9c1.24 0 2.25-1.01 2.25-2.25 0-1.34-1.01-2.42-2.25-2.42z"
            fill="#ffffff"
          />
          <path d="M9.5 9.2v6M7.7 10.3v4.9M5.9 11.7v3.3" stroke="#ffffff" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      );
  }
}

const STREAMING_PLATFORMS = [
  "Spotify",
  "Apple Music",
  "YouTube Music",
  "Deezer",
  "Amazon Music",
  "Tidal",
  "SoundCloud",
];

function StoreButtons({ centered = false }: { centered?: boolean }) {
  return (
    <div
      className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 ${
        centered ? "justify-center" : "justify-start"
      }`}
    >
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="store-badge-btn"
        aria-label="Baixar Musicpostr no Google Play"
      >
        <GooglePlayIcon className="h-6 w-6 text-primary shrink-0" />
        <div className="flex flex-col text-left leading-tight">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
            Disponível no
          </span>
          <span className="text-sm font-bold text-foreground">Google Play</span>
        </div>
      </a>

      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="store-badge-btn"
        aria-label="Baixar Musicpostr na App Store"
      >
        <AppleIcon className="h-6 w-6 text-foreground shrink-0" />
        <div className="flex flex-col text-left leading-tight">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">
            Em breve na
          </span>
          <span className="text-sm font-bold text-foreground">App Store</span>
        </div>
      </a>
    </div>
  );
}

const STEPS = [
  {
    number: "01",
    icon: Smartphone,
    title: "Crie sua conta em segundos",
    description:
      "Entre com e-mail ou Google, personalize seu perfil com avatar, banner e escolha entre tema Claro ou Escuro.",
  },
  {
    number: "02",
    icon: Search,
    title: "Explore artistas, álbuns e produtores",
    description:
      "Busque discografias oficiais, singles, EPs, gravadoras, usuários (@) e até quem produziu cada faixa.",
  },
  {
    number: "03",
    icon: MessageSquareHeart,
    title: "Avalie de 1 a 10 e destaque sua faixa",
    description:
      "Escreva sua crítica, marque a música favorita do disco e gere cards em alta definição para os Stories.",
  },
  {
    number: "04",
    icon: Share2,
    title: "Conecte-se com amigos e comunidades",
    description:
      "Acompanhe o feed exclusivo de amigos, participe de comunidades por álbum e descubra rankings globais e do Brasil.",
  },
];

const FEATURES = [
  {
    icon: Star,
    title: "Avaliações & Faixa Favorita",
    description:
      "Dê notas de 1 a 10 para álbuns, EPs e singles, escreva sua resenha em formato de citação e destaque a faixa favorita do disco.",
  },
  {
    icon: Share2,
    title: "Cards para Stories & Galeria",
    description:
      "Compartilhe suas avaliações com cards estilizados em alta definição, fundo desfocado e salvamento direto na galeria.",
  },
  {
    icon: Users,
    title: "Feed Exclusivo de Amigos",
    description:
      "Timeline focada nos seus amigos com curtidas, comentários em thread com respostas, edição, exclusão e marcações com @.",
  },
  {
    icon: MessageSquareHeart,
    title: "Comunidades por Álbum",
    description:
      "Cada álbum possui sua própria comunidade dedicada com Nota da Comunidade, membros e discussões abertas sobre o disco.",
  },
  {
    icon: Trophy,
    title: "Rankings Global & Brasil",
    description:
      "Pódio Top 3 com troféus Ouro, Prata e Bronze, Mais bem avaliados, Populares, Novos lançamentos e filtros por gênero.",
  },
  {
    icon: Mic,
    title: "Produção, Créditos & Produtores",
    description:
      "Integração com Genius e MusicBrainz para ver produtores, compositores e engenheiros por álbum ou faixa — e abrir o perfil de cada produtor.",
  },
  {
    icon: Award,
    title: "Premiações & Discografias Oficiais",
    description:
      "Álbuns Oficiais separados de Singles e EPs, além de indicações e vitórias oficiais sincronizadas entre artista e álbum.",
  },
  {
    icon: ListMusic,
    title: "Listas, Favoritos & Superfã",
    description:
      "Organize álbuns em listas personalizadas, marque seus favoritos, siga seus ídolos e ative o selo Superfã nos artistas que você ama.",
  },
];

export default function HomePage() {
  return (
    <div id="inicio" className="home-landing">
      {/* 1. HERO */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="hero-glow" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Esquerda: Apresentação */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-left">
              <div className="inline-flex items-center gap-2 self-start rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Rede social de música • Beta Fechado no Android</span>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src="/icon.png"
                  alt="Ícone oficial do Musicpostr"
                  className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl shadow-lg shadow-primary/20 border border-border/60 shrink-0"
                />
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.05]">
                  Avalie álbuns.{" "}
                  <span className="text-primary">Compartilhe música.</span>
                </h1>
              </div>

              <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
                O <strong className="text-foreground">Musicpostr</strong> é o seu
                diário e rede social musical no celular. Dê notas de 1 a 10,
                descubra quem produziu cada faixa, participe de comunidades por
                álbum, monte listas e compartilhe cards personalizados nos Stories.
              </p>

              <StoreButtons />

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Login com E-mail e Google
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Headphones className="h-4 w-4 text-primary" />
                  7 plataformas de streaming
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Disc className="h-4 w-4 text-primary" />
                  Genius + MusicBrainz + Deezer
                </span>
              </div>
            </div>

            {/* Direita: Preview estilizado do Card de Avaliação + Dynamic Island */}
            <div className="lg:col-span-5 flex flex-col items-center gap-4">
              {/* Dynamic Island Toast Preview */}
              <div className="inline-flex items-center gap-3 rounded-full bg-zinc-950 text-white border border-emerald-500/35 px-3.5 py-2 shadow-xl shadow-black/30">
                <img
                  src="/icon.png"
                  alt="Miniatura da capa"
                  className="h-8 w-8 rounded-lg object-cover border border-white/15"
                />
                <div className="text-left leading-tight pr-2">
                  <p className="text-xs font-bold">Avaliação publicada</p>
                  <p className="text-[11px] text-zinc-400">
                    Random Access Memories • 9.4
                  </p>
                </div>
              </div>

              {/* Card de Avaliação estilo Musicpostr */}
              <div className="w-full max-w-sm rounded-3xl border border-border bg-card/95 backdrop-blur-md p-5 shadow-2xl shadow-primary/10 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-xs font-extrabold text-primary">
                      MP
                    </div>
                    <div className="leading-tight">
                      <p className="text-sm font-bold text-foreground">
                        @musiclover
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        Avaliou agora mesmo
                      </p>
                    </div>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-emerald-500 bg-emerald-500/10 text-sm font-extrabold text-emerald-500">
                    9.4
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <img
                    src="/icon.png"
                    alt="Capa do álbum"
                    className="h-16 w-16 rounded-xl object-cover border border-border shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-extrabold text-foreground leading-snug">
                      Random Access Memories
                    </p>
                    <p className="text-xs font-medium text-muted-foreground">
                      Daft Punk • Álbum • 2013
                    </p>
                    <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-primary/12 border border-primary/25 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                      <Heart className="h-3 w-3 fill-rose-500 text-rose-500" />
                      <span>Instant Crush</span>
                    </div>
                  </div>
                </div>

                <blockquote className="rounded-2xl bg-secondary/70 border border-border/60 px-4 py-3 text-center italic text-sm text-foreground/90">
                  “Produção impecável do início ao fim. Um clássico moderno que
                  envelhece cada vez melhor.”
                </blockquote>

                <div className="flex items-center justify-between pt-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-foreground/80">
                    <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                    42 curtidas
                  </span>
                  <span className="font-semibold text-primary">
                    Pronto para Stories ✨
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOBRE + BANNER OFICIAL */}
      <section id="sobre" className="py-16 sm:py-24 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              O que é o Musicpostr
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Mais do que dar nota: viva a música em comunidade
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Criado para fãs de música que gostam de catalogar cada álbum ouvido,
              conhecer os bastidores da produção, acompanhar premiações oficiais e
              trocar recomendações reais com amigos.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border/80 shadow-2xl shadow-primary/10 bg-zinc-950">
            <img
              src="/playstore-feature-graphic-1024x500.png"
              alt="Apresentação oficial do aplicativo Musicpostr"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. COMO FUNCIONA */}
      <section
        id="como-funciona"
        className="py-16 sm:py-24 border-b border-border/60 bg-secondary/25"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Como funciona
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Comece sua jornada musical em 4 passos
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4 shadow-sm hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-extrabold tracking-widest text-muted-foreground/70">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. RECURSOS COMPLETOS */}
      <section id="recursos" className="py-16 sm:py-24 border-b border-border/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Recursos do aplicativo
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Tudo o que você encontra no Musicpostr
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground">
              Pensado nos mínimos detalhes para ser leve, bonito e completo em
              qualquer tela.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-3 hover:border-primary/40 transition-colors"
                >
                  <div className="h-10 w-10 rounded-xl bg-primary/12 text-primary flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Barra de Streamings Suportados */}
          <div className="mt-14 rounded-3xl border border-border bg-card/80 p-6 sm:p-8 text-center">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary mb-2">
              <Headphones className="h-4 w-4" />
              <span>Ouça no seu app favorito</span>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Abra qualquer álbum diretamente na plataforma de streaming que você
              já usa no dia a dia.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {STREAMING_PLATFORMS.map((platform) => (
                <div
                  key={platform}
                  className="inline-flex items-center gap-2.5 rounded-2xl border border-border bg-secondary/60 px-4 py-2.5 text-sm font-semibold text-foreground"
                >
                  <StreamingBadgeIcon name={platform} />
                  <span>{platform}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA FINAL / BAIXAR */}
      <section id="baixar" className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/15 via-card to-card p-8 sm:p-12 text-center shadow-xl shadow-primary/10">
            <img
              src="/icon_transparent_512x512.png"
              alt="Musicpostr"
              className="h-16 w-16 mx-auto mb-5 object-contain"
            />
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Pronto para avaliar seus álbuns favoritos?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto mb-8">
              Baixe o Musicpostr no seu celular, conecte-se com amigos e comece a
              construir seu histórico musical hoje mesmo.
            </p>
            <StoreButtons centered />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/70 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2.5 font-bold text-foreground">
            <img
              src="/icon_transparent_48x48.png"
              alt="Musicpostr"
              className="h-6 w-6 object-contain"
            />
            <span>Musicpostr</span>
          </div>
          <p className="text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Musicpostr. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <Link
              to="/privacidade"
              className="font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              Política de Privacidade
            </Link>
            <span className="text-border">•</span>
            <a
              href="mailto:contato@musicpostr.app"
              className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              contato@musicpostr.app
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
