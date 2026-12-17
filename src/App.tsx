import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { Cover } from '@/components/scrapbook/Cover';
import { Timeline } from '@/components/scrapbook/Timeline';
import { PhotoGallery } from '@/components/scrapbook/PhotoGallery';
import { Soundtrack } from '@/components/scrapbook/Soundtrack';
import { AnniversaryLetter } from '@/components/scrapbook/AnniversaryLetter';
import { FinalChapter } from '@/components/scrapbook/FinalChapter';
import { MemoryDetail } from '@/components/scrapbook/MemoryDetail';
import { EditModeProvider } from '@/context/EditModeContext';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useMemoryHash } from '@/hooks/useMemoryHash';

function Scrapbook() {
  const activeId = useActiveSection();
  const { memoryId, openMemory, closeMemory } = useMemoryHash();

  return (
    <div className="min-h-screen flex flex-col justify-between bg-surface/85 paper-grain">
      <Navigation activeId={activeId} />
      <main className="flex-1 flex flex-col">
        <Cover />
        <Timeline onOpenMemory={openMemory} />
        <PhotoGallery />
        <Soundtrack />
        <AnniversaryLetter />
        <FinalChapter />
      </main>
      <Footer />
      <MemoryDetail memoryId={memoryId} onClose={closeMemory} onOpen={openMemory} />
    </div>
  );
}

export default function App() {
  return (
    <EditModeProvider>
      <Scrapbook />
    </EditModeProvider>
  );
}
