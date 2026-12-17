import { Pause, Play } from 'lucide-react';
import { siteContent } from '@/data/content';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';
import { Editable } from '@/components/ui/Editable';
import { Photo } from '@/components/ui/Photo';
import { Reveal } from '@/components/ui/Reveal';
import { WashiTape } from '@/components/ui/WashiTape';

export function Soundtrack() {
  const player = useAudioPlayer(siteContent.soundtrack.audioSrc);

  return (
    <section
      id="soundtrack"
      className="flex-1 max-w-5xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl lg:py-section flex flex-col items-center justify-center"
    >
      <Reveal className="text-center mb-gutter-lg lg:mb-12 flex flex-col items-center gap-gutter-xs lg:gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-primary lg:hidden">
          {siteContent.soundtrack.eyebrowMobile}
        </span>
        <span className="hidden lg:inline font-label text-label-md uppercase text-primary">
          {siteContent.soundtrack.eyebrow}
        </span>
        <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-on-surface">
          {siteContent.soundtrack.heading}
        </h2>
      </Reveal>

      {/* Mobile player */}
      <Reveal className="lg:hidden w-full">
        <section className="w-full bg-surface-container-low rounded-sm border border-outline-variant shadow-lg p-gutter-md flex flex-col gap-gutter-md">
          <div className="bg-surface-container p-gutter-sm rounded-xs border border-outline-variant">
            <Photo
              src="/images/soundtrack/album.jpg"
              alt="Album art vinyl placeholder"
              className="w-full aspect-square"
              placeholderLabel="Album art"
            />
          </div>

          <div className="text-center">
            <Editable
              editKey="soundtrack.songTitle"
              value={siteContent.soundtrack.songTitle}
              as="h3"
              className="font-headline text-headline-sm text-on-surface"
            />
            <Editable
              editKey="soundtrack.artistMobile"
              value={siteContent.soundtrack.artistMobile}
              className="font-script text-script-md text-on-surface-variant"
            />
          </div>

          <Editable
            editKey="soundtrack.messageMobile"
            value={siteContent.soundtrack.messageMobile}
            multiline
            className="font-body text-body-sm text-on-surface text-center"
          />

          <PlayerControls player={player} />
        </section>
      </Reveal>

      {/* Desktop player */}
      <Reveal className="hidden lg:block w-full max-w-4xl">
        <section className="w-full bg-surface-container-low rounded-sm border border-outline-variant shadow-xl p-gutter-xl grid grid-cols-12 gap-gutter-xl items-center relative">
          <WashiTape className="w-20 h-5 absolute -top-2.5 left-12 -rotate-2" />

          <div className="col-span-5 flex flex-col items-center">
            <div className="w-full bg-surface-container p-gutter-md rounded-xs border border-outline-variant shadow-md -rotate-1 relative">
              <Photo
                src="/images/soundtrack/album.jpg"
                alt="Vintage vinyl record and album sleeve placeholder"
                className="w-full aspect-square"
                placeholderLabel="Album art"
              />
              <Editable
                editKey="soundtrack.albumCaption"
                value={siteContent.soundtrack.albumCaption}
                className="font-script text-script-md text-on-surface text-center mt-gutter-sm"
              />
            </div>
          </div>

          <div className="col-span-7 flex flex-col gap-gutter-lg">
            <div>
              <span className="font-label text-label-md uppercase text-primary">
                {siteContent.soundtrack.nowPlaying}
              </span>
              <Editable
                editKey="soundtrack.songTitle"
                value={siteContent.soundtrack.songTitle}
                as="h3"
                className="font-headline text-headline-md text-on-surface mt-1"
              />
              <Editable
                editKey="soundtrack.artist"
                value={siteContent.soundtrack.artist}
                className="font-script text-script-md text-on-surface-variant mt-1"
              />
            </div>

            <Editable
              editKey="soundtrack.message"
              value={siteContent.soundtrack.message}
              multiline
              className="font-body text-body-md text-on-surface text-pretty"
            />

            <PlayerControls player={player} />
          </div>
        </section>
      </Reveal>
    </section>
  );
}

function PlayerControls({
  player,
}: {
  player: ReturnType<typeof useAudioPlayer>;
}) {
  const disabled = player.missing || !player.ready;

  return (
    <div className="bg-surface-container/60 p-gutter-md lg:p-gutter-lg rounded-sm border border-outline-variant flex flex-col gap-gutter-md">
      <div className="flex items-center gap-gutter-md">
        <button
          type="button"
          aria-label={player.isPlaying ? 'Pause anniversary song' : 'Play anniversary song'}
          onClick={() => void player.toggle()}
          disabled={disabled}
          className="w-12 h-12 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center hover:opacity-95 transition-opacity duration-state-change shrink-0 disabled:opacity-50"
        >
          {player.isPlaying ? (
            <Pause className="w-6 h-6 fill-current" aria-hidden="true" />
          ) : (
            <Play className="w-6 h-6 fill-current" aria-hidden="true" />
          )}
        </button>

        <div className="flex-1 flex flex-col gap-gutter-xs">
          <input
            type="range"
            min={0}
            max={Math.max(1, Math.floor(player.duration))}
            value={Math.floor(player.currentTime)}
            aria-label="Audio playback progress"
            disabled={disabled}
            onChange={(event) => player.seek(Number(event.target.value))}
            className="w-full accent-primary cursor-pointer disabled:cursor-not-allowed"
          />
          <div className="flex items-center justify-between tabular-nums text-on-surface-variant">
            <span className="font-body text-body-sm">{player.currentLabel}</span>
            <span className="font-body text-body-sm">{player.durationLabel}</span>
          </div>
        </div>
      </div>

      {player.missing ? (
        <p className="font-body text-body-sm text-on-surface-variant text-center">
          {siteContent.soundtrack.missingHint}
        </p>
      ) : null}
    </div>
  );
}
