import { Inventory2Outlined } from "@mui/icons-material";
import AuthCard from "../components/AuthCard.jsx";
import FormField from "../components/FormField.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import { productApi } from "../api/index.js";
import { useNotify } from "../components/Notifier.jsx";
import { useForm, useSubmit } from "../hooks/useForm.js";

const empty = { title: "", price: "", description: "" };

export default function AddProduct() {
  const notify = useNotify();
  const { values, setValues, onChange } = useForm(empty);
  const [submit, loading] = useSubmit(async () => {
    await productApi.create({ ...values, price: Number(values.price) });
    notify("Product add ho gaya!");
    setValues(empty);
  });

  return (
    <AuthCard icon={<Inventory2Outlined />} title="Add product" subtitle="Sirf admin naye products add kar sakta hai" maxWidth={520}>
      <form onSubmit={submit}>
        <FormField label="Title" name="title" value={values.title} onChange={onChange} />
        <FormField label="Price" name="price" type="number" inputProps={{ min: 0 }} value={values.price} onChange={onChange} />
        <FormField label="Description" name="description" multiline minRows={4} value={values.description} onChange={onChange} />
        <SubmitButton loading={loading}>Add product</SubmitButton>
      </form>
    </AuthCard>
  );
}
