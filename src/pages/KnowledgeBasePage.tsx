import { useState } from "react";
import { Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import KnowledgeBaseCard from "@/components/knowledge/KnowledgeBaseCard";
import CreateKnowledgeBaseDrawer from "@/components/knowledge/CreateKnowledgeBaseDrawer";

const SAMPLE = [
  {
    title: "Test",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    createdOn: "14/07/2025",
  },
  {
    title: "Test",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    createdOn: "14/07/2025",
  },
  {
    title: "Test",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    createdOn: "14/07/2025",
  },
  {
    title: "Test",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    createdOn: "14/07/2025",
  },
  {
    title: "Test",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    createdOn: "14/07/2025",
  },
  {
    title: "Test",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    createdOn: "14/07/2025",
  },
];

const KnowledgeBasePage = () => {
  const [createOpen, setCreateOpen] = useState(false);
  const rowsPerPage = 10;
  const totalRows = SAMPLE.length;
  const page = 1;
  const totalPages = 1;

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-[26px] font-bold tracking-tight text-foreground">Knowledge Base</h1>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search..."
              className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <Button
            type="button"
            className="h-9 shrink-0 rounded-md bg-primary px-4 font-medium text-primary-foreground hover:bg-primary/90"
            onClick={() => setCreateOpen(true)}
          >
            + Create New
          </Button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-border bg-background">
        <div className="grid flex-1 grid-cols-1 gap-5 p-6 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE.map((item, i) => (
            <KnowledgeBaseCard key={i} title={item.title} description={item.description} createdOn={item.createdOn} />
          ))}
        </div>

        <div className="flex flex-col gap-3 border-t border-border px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            {totalRows} row{totalRows === 1 ? "" : "s"}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Rows per page</span>
              <select
                className="h-8 rounded border border-input bg-background px-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                defaultValue={String(rowsPerPage)}
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
            </div>
            <span className="text-sm text-muted-foreground">
              page {page} of {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <Button type="button" variant="outline" size="icon" className="h-8 w-8" disabled aria-label="First page">
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button type="button" variant="outline" size="icon" className="h-8 w-8" disabled aria-label="Previous page">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button type="button" variant="outline" size="icon" className="h-8 w-8" disabled aria-label="Next page">
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button type="button" variant="outline" size="icon" className="h-8 w-8" disabled aria-label="Last page">
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <CreateKnowledgeBaseDrawer
        open={createOpen}
        onOpenChange={setCreateOpen}
        onCreate={() => {
          /* wire API later */
        }}
      />
    </div>
  );
};

export default KnowledgeBasePage;
