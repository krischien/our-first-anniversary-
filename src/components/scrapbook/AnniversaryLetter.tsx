import { Heart } from 'lucide-react';
import { siteContent } from '@/data/content';
import { useEditModeContext } from '@/context/EditModeContext';
import { Editable } from '@/components/ui/Editable';
import { Reveal } from '@/components/ui/Reveal';

export function AnniversaryLetter() {
  const { enabled, getEdit, setEdit } = useEditModeContext();
  const letterBody = getEdit(
    'letter.bodyHtml',
    [
      siteContent.letter.greeting,
      ...siteContent.letter.body,
      siteContent.letter.closing,
      siteContent.letter.signature,
    ].join('\n\n'),
  );

  return (
    <section
      id="letter"
      className="flex-1 max-w-4xl w-full mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl lg:py-section flex flex-col items-center"
    >
      <Reveal className="w-full">
        <div className="w-full bg-surface-container rounded-sm border border-outline-variant shadow-xl p-gutter-sm lg:p-gutter-lg relative">
          <article className="bg-surface-container-low rounded-xs border border-outline-variant shadow-inner p-gutter-lg lg:p-12 relative">
            <div className="flex items-start justify-between gap-gutter-sm lg:gap-gutter-lg border-b border-dashed border-outline-variant pb-gutter-md lg:pb-gutter-lg mb-gutter-md lg:mb-gutter-xl">
              <div>
                <span className="font-label text-label-md uppercase text-primary lg:hidden">
                  {siteContent.letter.eyebrowMobile}
                </span>
                <span className="hidden lg:inline font-label text-label-md uppercase text-primary">
                  {siteContent.letter.eyebrow}
                </span>
                <h2 className="font-script text-headline-lg-mobile lg:text-display-lg text-on-surface mt-1">
                  {siteContent.letter.heading}
                </h2>
              </div>

              <div className="flex flex-col items-center gap-gutter-xs shrink-0">
                <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-primary text-on-primary border-2 border-dashed border-outline-variant shadow-md flex items-center justify-center">
                  <Heart className="w-5 h-5 lg:w-7 lg:h-7 fill-current" aria-hidden="true" />
                </div>
                <span className="hidden lg:inline font-label text-label-md uppercase text-on-surface">
                  {siteContent.letter.sealDate}
                </span>
              </div>
            </div>

            {enabled ? (
              <div
                contentEditable
                suppressContentEditableWarning
                aria-label="Editable personal anniversary letter"
                className="lined-stationery min-h-[300px] lg:min-h-[380px] font-body text-body-md lg:text-body-lg text-on-surface outline-none focus:ring-1 focus:ring-outline rounded-xs p-2 -m-2 whitespace-pre-wrap leading-relaxed"
                onBlur={(event) => setEdit('letter.bodyHtml', event.currentTarget.innerText)}
              >
                {letterBody}
              </div>
            ) : (
              <div
                aria-label="Personal anniversary letter"
                className="lined-stationery min-h-[300px] lg:min-h-[380px] font-body text-body-md lg:text-body-lg text-on-surface"
              >
                <p className="mb-4 lg:mb-6">{siteContent.letter.greeting}</p>
                {siteContent.letter.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="mb-4 lg:mb-6">
                    {paragraph}
                  </p>
                ))}
                <p className="font-script text-script-lg text-on-surface mt-6 lg:mt-8">
                  {siteContent.letter.closing}
                </p>
                <Editable
                  editKey="letter.signature"
                  value={siteContent.letter.signature}
                  className="font-script text-script-lg text-primary"
                />
              </div>
            )}
          </article>
        </div>
      </Reveal>
    </section>
  );
}
