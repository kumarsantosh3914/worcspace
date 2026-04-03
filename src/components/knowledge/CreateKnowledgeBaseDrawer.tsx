import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CreateKnowledgeBaseDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (data: { name: string; description: string; vectorStore: string; embeddingModel: string }) => void;
}

const CreateKnowledgeBaseDrawer = ({ open, onOpenChange, onCreate }: CreateKnowledgeBaseDrawerProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [vectorStore, setVectorStore] = useState("qdrant");
  const [embeddingModel, setEmbeddingModel] = useState("text-embedding-ada-002");

  const handleCreate = () => {
    if (!name.trim()) return;
    onCreate({ name, description, vectorStore, embeddingModel });
    setName("");
    setDescription("");
    onOpenChange(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col gap-0 overflow-hidden p-0 sm:max-w-[440px]">
        <SheetHeader className="space-y-2 border-b border-border px-6 pb-5 pt-6">
          <SheetTitle>Create New Knowledge Base</SheetTitle>
          <SheetDescription>Best for quick answers from documents, websites and text files.</SheetDescription>
        </SheetHeader>

        <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6">
          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="kb-name">
                Name (Cannot be edited later)<span className="text-destructive">*</span>
              </Label>
              <Input id="kb-name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="kb-desc">Description</Label>
              <Textarea
                id="kb-desc"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label>
                Vector Store<span className="text-destructive">*</span>
              </Label>
              <Select value={vectorStore} onValueChange={setVectorStore}>
                <SelectTrigger>
                  <SelectValue placeholder="Select store" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="qdrant">Qdrant</SelectItem>
                  <SelectItem value="pinecone">Pinecone</SelectItem>
                  <SelectItem value="weaviate">Weaviate</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>
                LLM Embedding Model<span className="text-destructive">*</span>
              </Label>
              <Select value={embeddingModel} onValueChange={setEmbeddingModel}>
                <SelectTrigger>
                  <SelectValue placeholder="Select model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text-embedding-ada-002">text-embedding-ada-002</SelectItem>
                  <SelectItem value="text-embedding-3-small">text-embedding-3-small</SelectItem>
                  <SelectItem value="text-embedding-3-large">text-embedding-3-large</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="mt-auto border-t border-border px-6 py-4">
          <div className="flex justify-end">
            <Button type="button" onClick={handleCreate} disabled={!name.trim()} className="min-w-[100px]">
              Create
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CreateKnowledgeBaseDrawer;
