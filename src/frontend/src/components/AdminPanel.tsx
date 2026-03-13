import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Category,
  Unit,
  type Vegetable,
  useAddVegetable,
  useDeleteVegetable,
  useGetAllVegetables,
  useToggleAvailability,
  useUpdateVegetable,
} from "../hooks/useQueries";

const CATEGORY_OPTIONS = Object.values(Category);
const UNIT_OPTIONS = Object.values(Unit);

interface VegForm {
  name: string;
  priceInINR: string;
  unit: Unit;
  category: Category;
  imageEmoji: string;
}

const EMPTY_FORM: VegForm = {
  name: "",
  priceInINR: "",
  unit: Unit.kg,
  category: Category.others,
  imageEmoji: "🥦",
};

export default function AdminPanel() {
  const { data: vegetables = [], isLoading } = useGetAllVegetables();
  const addVeg = useAddVegetable();
  const updateVeg = useUpdateVegetable();
  const deleteVeg = useDeleteVegetable();
  const toggleAvail = useToggleAvailability();

  const [addOpen, setAddOpen] = useState(false);
  const [editVeg, setEditVeg] = useState<Vegetable | null>(null);
  const [form, setForm] = useState<VegForm>(EMPTY_FORM);

  function openAdd() {
    setForm(EMPTY_FORM);
    setAddOpen(true);
  }

  function openEdit(veg: Vegetable) {
    setEditVeg(veg);
    setForm({
      name: veg.name,
      priceInINR: veg.priceInINR.toString(),
      unit: veg.unit,
      category: veg.category,
      imageEmoji: veg.imageEmoji,
    });
  }

  async function handleAdd() {
    if (!form.name || !form.priceInINR) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      await addVeg.mutateAsync({
        name: form.name,
        priceInINR: BigInt(form.priceInINR),
        unit: form.unit,
        category: form.category,
        imageEmoji: form.imageEmoji,
      });
      toast.success(`${form.imageEmoji} ${form.name} added successfully!`);
      setAddOpen(false);
    } catch {
      toast.error("Failed to add vegetable");
    }
  }

  async function handleUpdate() {
    if (!editVeg || !form.name || !form.priceInINR) return;
    try {
      await updateVeg.mutateAsync({
        id: editVeg.id,
        name: form.name,
        priceInINR: BigInt(form.priceInINR),
        unit: form.unit,
        category: form.category,
        available: editVeg.available,
        imageEmoji: form.imageEmoji,
      });
      toast.success("Vegetable updated!");
      setEditVeg(null);
    } catch {
      toast.error("Failed to update vegetable");
    }
  }

  async function handleDelete(id: bigint, name: string) {
    try {
      await deleteVeg.mutateAsync(id);
      toast.success(`${name} deleted.`);
    } catch {
      toast.error("Failed to delete");
    }
  }

  async function handleToggle(id: bigint) {
    try {
      await toggleAvail.mutateAsync(id);
    } catch {
      toast.error("Failed to update availability");
    }
  }

  return (
    <section className="py-14 bg-muted/30" id="admin">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Admin Panel 🛠️
            </h2>
            <p className="text-muted-foreground font-body text-sm mt-1">
              Manage vegetable listings and prices
            </p>
          </div>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={openAdd}
                className="gap-2"
                data-ocid="admin.open_modal_button"
              >
                <Plus className="w-4 h-4" />
                Add Vegetable
              </Button>
            </DialogTrigger>
            <DialogContent data-ocid="admin.dialog">
              <DialogHeader>
                <DialogTitle className="font-display">
                  Add New Vegetable
                </DialogTitle>
              </DialogHeader>
              <VegForm form={form} setForm={setForm} />
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setAddOpen(false)}
                  data-ocid="admin.cancel_button"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAdd}
                  disabled={addVeg.isPending}
                  data-ocid="admin.submit_button"
                >
                  {addVeg.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : null}
                  Add Vegetable
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Edit Dialog */}
        <Dialog
          open={!!editVeg}
          onOpenChange={(o) => {
            if (!o) setEditVeg(null);
          }}
        >
          <DialogContent data-ocid="admin.dialog">
            <DialogHeader>
              <DialogTitle className="font-display">Edit Vegetable</DialogTitle>
            </DialogHeader>
            <VegForm form={form} setForm={setForm} />
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setEditVeg(null)}
                data-ocid="admin.cancel_button"
              >
                Cancel
              </Button>
              <Button
                onClick={handleUpdate}
                disabled={updateVeg.isPending}
                data-ocid="admin.save_button"
              >
                {updateVeg.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : null}
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Table */}
        {isLoading ? (
          <div className="text-center py-12" data-ocid="admin.loading_state">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
          </div>
        ) : vegetables.length === 0 ? (
          <div
            className="text-center py-16 bg-card rounded-2xl border border-border"
            data-ocid="admin.empty_state"
          >
            <div className="text-5xl mb-3">🥦</div>
            <p className="font-display text-lg font-semibold">
              No vegetables yet
            </p>
            <p className="text-muted-foreground font-body text-sm">
              Add your first vegetable above
            </p>
          </div>
        ) : (
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <Table data-ocid="admin.table">
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Available</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vegetables.map((veg, i) => (
                    <TableRow
                      key={veg.id.toString()}
                      data-ocid={`admin.row.${i + 1}`}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{veg.imageEmoji}</span>
                          <span className="font-semibold font-body text-sm">
                            {veg.name}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize text-xs">
                          {veg.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-display font-bold text-primary">
                          ₹{veg.priceInINR.toString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="text-muted-foreground font-body text-sm">
                          /{veg.unit}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={veg.available}
                          onCheckedChange={() => handleToggle(veg.id)}
                          data-ocid={`admin.switch.${i + 1}`}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEdit(veg)}
                            data-ocid={`admin.edit_button.${i + 1}`}
                          >
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-destructive hover:text-destructive"
                                data-ocid={`admin.delete_button.${i + 1}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent data-ocid="admin.dialog">
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Delete {veg.name}?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will permanently remove {veg.imageEmoji}{" "}
                                  {veg.name} from the catalog.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel data-ocid="admin.cancel_button">
                                  Cancel
                                </AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(veg.id, veg.name)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  data-ocid="admin.confirm_button"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function VegForm({
  form,
  setForm,
}: {
  form: VegForm;
  setForm: (f: VegForm) => void;
}) {
  return (
    <div className="grid gap-4 py-2">
      <div className="grid grid-cols-4 items-center gap-3">
        <Label className="text-right text-sm" htmlFor="emoji">
          Emoji
        </Label>
        <Input
          id="emoji"
          value={form.imageEmoji}
          onChange={(e) => setForm({ ...form, imageEmoji: e.target.value })}
          className="col-span-3 text-2xl"
          placeholder="🥦"
          data-ocid="admin.input"
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-3">
        <Label className="text-right text-sm" htmlFor="name">
          Name*
        </Label>
        <Input
          id="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="col-span-3"
          placeholder="e.g. Tomato"
          data-ocid="admin.input"
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-3">
        <Label className="text-right text-sm" htmlFor="price">
          Price (₹)*
        </Label>
        <Input
          id="price"
          type="number"
          value={form.priceInINR}
          onChange={(e) => setForm({ ...form, priceInINR: e.target.value })}
          className="col-span-3"
          placeholder="e.g. 40"
          data-ocid="admin.input"
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-3">
        <Label className="text-right text-sm">Unit</Label>
        <Select
          value={form.unit}
          onValueChange={(v) => setForm({ ...form, unit: v as Unit })}
        >
          <SelectTrigger className="col-span-3" data-ocid="admin.select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {UNIT_OPTIONS.map((u) => (
              <SelectItem key={u} value={u}>
                {u}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-4 items-center gap-3">
        <Label className="text-right text-sm">Category</Label>
        <Select
          value={form.category}
          onValueChange={(v) => setForm({ ...form, category: v as Category })}
        >
          <SelectTrigger className="col-span-3" data-ocid="admin.select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CATEGORY_OPTIONS.map((c) => (
              <SelectItem key={c} value={c} className="capitalize">
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
