import ChaptersHeader from "./ChaptersHeader";
import YourChapters from "./YourChapters";
import ChapterList from "./ChapterList";
import ChapterSidebar from "./ChapterSidebar";

export default function Chapters() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 md:px-8">
      <ChaptersHeader />

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <YourChapters />
          <ChapterList />
        </div>

        <ChapterSidebar />
      </div>
    </main>
  );
}
