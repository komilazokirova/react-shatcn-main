import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { createProduct, getCategories } from "@/services/products"

const schema = z.object({
  title: z.string().min(1, "Title kiritish shart"),
  price: z.coerce.number().min(1, "Narx 0 dan katta bo'lsin"),
  description: z.string().min(1, "Description kiritish shart"),
  categoryId: z.coerce.number(),
  images: z.string().url("To'g'ri URL kiriting"),
})

export const ProductForm = () => {
  const [categories, setCategories] = useState([])

  // Categorylarni API dan olish
  useEffect(() => {
    getCategories().then(setCategories)
  }, [])

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      price: 0,
      description: "",
      categoryId: 0,
      images: "",
    },
  })

  const onSubmit = async (data) => {
    try {
      const res = await createProduct({
        ...data,
        images: [data.images], // API array kutadi
      })
      console.log("✅ Mahsulot yaratildi:", res)
      form.reset()
    } catch (err) {
      console.error("❌ Xato:", err)
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4 w-full max-w-md p-6 border rounded-lg shadow"
      >
        <h1 className="text-2xl font-bold">Mahsulot yaratish</h1>

        {/* Title */}
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Mahsulot nomi" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Price */}
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Narx</FormLabel>
              <FormControl>
                <Input type="number" placeholder="100" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Description */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Input placeholder="Mahsulot haqida" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Category */}
        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Category tanlang" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={String(cat.id)}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Image URL */}
        <FormField
          control={form.control}
          name="images"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Rasm URL</FormLabel>
              <FormControl>
                <Input
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Yaratish</Button>
      </form>
    </Form>
  )
}